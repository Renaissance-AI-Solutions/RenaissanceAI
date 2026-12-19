#!/usr/bin/env python3
"""Zero-dependency lead-intake HTTP service for renaissanceai.solutions.

Replaces the local Mac Studio n8n webhook with a 24/7 systemd service on the VPS.
- Persists every valid lead to <LEAD_DATA_DIR>/leads.jsonl BEFORE sending email.
- Sends alert emails via (1) Resend API if RESEND_API_KEY is set, (2) explicit
  SMTP_* vars if set, or (3) RECORDS_SMTP_* vars from /etc/belisarius-records.env.
- Never logs or returns secret values.
"""

from collections import deque
from datetime import datetime, timezone
from email.message import EmailMessage
from email.utils import formataddr
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import smtplib
import ssl
import sys
import threading
import time
import urllib.error
import urllib.request
import uuid

MAX_BODY_BYTES = 16 * 1024
RATE_LIMIT_MAX = 5
RATE_LIMIT_WINDOW_SEC = 600  # 10 minutes
ACCEPTED_POST_PATHS = {"/api/lead-intake", "/webhook/website-lead-intake"}

EMAIL_RE = re.compile(r"^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$")
CTRL_RE = re.compile(r"[\r\n\x00-\x1f\x7f]+")

_rate_lock = threading.Lock()
_file_lock = threading.Lock()
_rate_buckets = {}  # ip -> deque[float]


def clean_single_line(value, max_len=200):
    if value is None:
        return ""
    text = CTRL_RE.sub(" ", str(value)).strip()
    return text[:max_len]


def clean_multiline(value, max_len=4000):
    if value is None:
        return ""
    text = str(value).replace("\r\n", "\n").replace("\r", "\n").replace("\x00", "").strip()
    return text[:max_len]


def resolve_mail_config():
    resend_key = os.environ.get("RESEND_API_KEY", "").strip()
    smtp_host = os.environ.get("SMTP_HOST", "").strip()
    smtp_user = os.environ.get("SMTP_USER", "").strip()
    smtp_pass = os.environ.get("SMTP_PASS", "").strip()
    smtp_port_raw = os.environ.get("SMTP_PORT", "").strip()

    rec_host = os.environ.get("RECORDS_SMTP_HOST", "").strip()
    rec_user = os.environ.get("RECORDS_SMTP_USER", "").strip()
    rec_pass = os.environ.get("RECORDS_SMTP_PASS", "").strip()
    rec_port_raw = os.environ.get("RECORDS_SMTP_PORT", "").strip()

    to_email = clean_single_line(os.environ.get("LEAD_TO_EMAIL", "teakesdev@gmail.com"), 254)
    from_name = clean_single_line(os.environ.get("LEAD_FROM_NAME", "Renaissance AI Website"), 120)
    explicit_from_email = clean_single_line(os.environ.get("LEAD_FROM_EMAIL", ""), 254)

    if resend_key:
        from_email = explicit_from_email or rec_user or "noreply@renaissanceai.solutions"
        return {
            "mode": "resend",
            "api_key": resend_key,
            "to_email": to_email,
            "from_name": from_name,
            "from_email": from_email,
        }

    if smtp_host and smtp_user and smtp_pass:
        port = int(smtp_port_raw) if smtp_port_raw.isdigit() else 465
        from_email = explicit_from_email or smtp_user
        return {
            "mode": "smtp",
            "host": smtp_host,
            "port": port,
            "user": smtp_user,
            "password": smtp_pass,
            "to_email": to_email,
            "from_name": from_name,
            "from_email": from_email,
        }

    if rec_host and rec_user and rec_pass:
        port = int(rec_port_raw) if rec_port_raw.isdigit() else 465
        from_email = explicit_from_email or rec_user
        return {
            "mode": "smtp",
            "host": rec_host,
            "port": port,
            "user": rec_user,
            "password": rec_pass,
            "to_email": to_email,
            "from_name": from_name,
            "from_email": from_email,
        }

    return {"mode": "unconfigured", "to_email": to_email, "from_name": from_name, "from_email": explicit_from_email}


def data_dir():
    return Path(os.environ.get("LEAD_DATA_DIR", "/var/lib/renaissanceai-leads"))


def append_jsonl(filename, record):
    target_dir = data_dir()
    target_dir.mkdir(parents=True, exist_ok=True)
    path = target_dir / filename
    line = json.dumps(record, ensure_ascii=False) + "\n"
    with _file_lock:
        with open(path, "a", encoding="utf-8") as fh:
            fh.write(line)
            fh.flush()
            os.fsync(fh.fileno())


def is_rate_limited(ip):
    now = time.monotonic()
    cutoff = now - RATE_LIMIT_WINDOW_SEC
    with _rate_lock:
        bucket = _rate_buckets.setdefault(ip, deque())
        while bucket and bucket[0] < cutoff:
            bucket.popleft()
        if len(bucket) >= RATE_LIMIT_MAX:
            return True
        bucket.append(now)
        # Keep memory bounded if many distinct IPs appear over time.
        if len(_rate_buckets) > 2048:
            stale = [k for k, v in _rate_buckets.items() if not v or v[-1] < cutoff]
            for k in stale:
                del _rate_buckets[k]
    return False


def build_email_text(lead):
    full_name = " ".join(p for p in (lead["first_name"], lead["last_name"]) if p).strip() or "(not provided)"
    lines = [
        f"New website lead ({lead['form_variant']} form)",
        "",
        f"Lead ID:   {lead['id']}",
        f"Received:  {lead['received_at']}",
        f"Name:      {full_name}",
        f"Business:  {lead['company']}",
        f"Email:     {lead['email'] or '(not provided)'}",
        f"Phone:     {lead['phone'] or '(not provided)'}",
        f"Interest:  {lead['interest'] or '(not provided)'}",
        f"Industry:  {lead['industry'] or '(not provided)'}",
        f"Source IP: {lead['source_ip'] or '(unknown)'}",
    ]
    if lead["notes"]:
        lines.extend(["", "Notes:", lead["notes"]])
    lines.extend(["", "---", "Sent by renaissanceai-lead-intake on corpus-vps"])
    return "\n".join(lines) + "\n"


def send_alert_email(lead):
    cfg = resolve_mail_config()
    mode = cfg["mode"]
    if mode == "unconfigured":
        raise RuntimeError("mail_unconfigured")

    subject = clean_single_line(
        f"[Website Lead] {lead['company']} ({lead['form_variant']})", max_len=180
    )
    body = build_email_text(lead)
    reply_to = lead["email"] if EMAIL_RE.match(lead["email"]) else ""

    if mode == "resend":
        payload = {
            "from": formataddr((cfg["from_name"], cfg["from_email"])),
            "to": [cfg["to_email"]],
            "subject": subject,
            "text": body,
        }
        if reply_to:
            payload["reply_to"] = reply_to
        req = urllib.request.Request(
            "https://api.resend.com/emails",
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Authorization": f"Bearer {cfg['api_key']}",
                "Content-Type": "application/json",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=15) as resp:
                if resp.status < 200 or resp.status >= 300:
                    raise RuntimeError(f"resend_http_{resp.status}")
        except urllib.error.HTTPError as exc:
            raise RuntimeError(f"resend_http_{exc.code}") from exc
        return "resend"

    msg = EmailMessage()
    msg["From"] = formataddr((cfg["from_name"], cfg["from_email"]))
    msg["To"] = cfg["to_email"]
    msg["Subject"] = subject
    if reply_to:
        msg["Reply-To"] = reply_to
    msg.set_content(body)

    context = ssl.create_default_context()
    port = cfg["port"]
    if port == 465:
        with smtplib.SMTP_SSL(cfg["host"], port, timeout=15, context=context) as server:
            server.login(cfg["user"], cfg["password"])
            server.send_message(msg)
    else:
        with smtplib.SMTP(cfg["host"], port, timeout=15) as server:
            server.ehlo()
            server.starttls(context=context)
            server.ehlo()
            server.login(cfg["user"], cfg["password"])
            server.send_message(msg)
    return "smtp"


class LeadIntakeHandler(BaseHTTPRequestHandler):
    server_version = "RenaissanceLeadIntake/1.0"

    def log_message(self, fmt, *args):
        ts = datetime.now(timezone.utc).isoformat()
        sys.stdout.write(f"{ts} [http] {self.client_address[0]} {fmt % args}\n")
        sys.stdout.flush()

    def _send_json(self, status, payload):
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _client_ip(self):
        xff = self.headers.get("X-Forwarded-For", "").strip()
        if xff:
            return clean_single_line(xff.split(",")[0], 64)
        return clean_single_line(self.client_address[0], 64)

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path == "/healthz":
            cfg = resolve_mail_config()
            self._send_json(200, {"ok": True, "mail_mode": cfg["mode"]})
            return
        self._send_json(404, {"ok": False, "error": "not_found"})

    def do_POST(self):
        path = self.path.split("?", 1)[0]
        if path not in ACCEPTED_POST_PATHS:
            self._send_json(404, {"ok": False, "error": "not_found"})
            return

        content_length_raw = self.headers.get("Content-Length", "")
        try:
            content_length = int(content_length_raw)
        except ValueError:
            self._send_json(400, {"ok": False, "error": "invalid_content_length"})
            return

        if content_length <= 0:
            self._send_json(400, {"ok": False, "error": "empty_body"})
            return
        if content_length > MAX_BODY_BYTES:
            self._send_json(413, {"ok": False, "error": "payload_too_large"})
            return

        raw = self.rfile.read(content_length)
        try:
            payload = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(400, {"ok": False, "error": "invalid_json"})
            return

        if not isinstance(payload, dict):
            self._send_json(400, {"ok": False, "error": "invalid_payload"})
            return

        # Silent honeypot drop for bots.
        if clean_single_line(payload.get("_hp"), 64) or clean_single_line(payload.get("website_url"), 256):
            self._send_json(200, {"ok": True})
            return

        ip = self._client_ip()
        if is_rate_limited(ip):
            self._send_json(429, {"ok": False, "error": "rate_limited"})
            return

        company = clean_single_line(payload.get("company"), 160)
        email = clean_single_line(payload.get("email"), 254)
        phone = clean_single_line(payload.get("phone"), 64)

        if not company or (not email and not phone):
            self._send_json(400, {"ok": False, "error": "company_and_contact_required"})
            return

        if email and not EMAIL_RE.match(email):
            self._send_json(400, {"ok": False, "error": "invalid_email"})
            return

        lead_id = str(uuid.uuid4())
        received_at = datetime.now(timezone.utc).isoformat()
        lead = {
            "id": lead_id,
            "received_at": received_at,
            "first_name": clean_single_line(payload.get("first_name"), 100),
            "last_name": clean_single_line(payload.get("last_name"), 100),
            "company": company,
            "email": email,
            "phone": phone,
            "interest": clean_single_line(payload.get("interest"), 100),
            "industry": clean_single_line(payload.get("industry"), 120),
            "form_variant": clean_single_line(payload.get("form_variant") or "main", 64),
            "notes": clean_multiline(payload.get("notes"), 4000),
            "source_ip": ip,
        }

        try:
            append_jsonl("leads.jsonl", lead)
        except OSError as exc:
            sys.stdout.write(f"{received_at} [lead] id={lead_id} persist_failed={type(exc).__name__}\n")
            sys.stdout.flush()
            self._send_json(500, {"ok": False, "error": "persist_failed"})
            return

        try:
            transport = send_alert_email(lead)
            append_jsonl(
                "deliveries.jsonl",
                {
                    "id": lead_id,
                    "timestamp": datetime.now(timezone.utc).isoformat(),
                    "status": "sent",
                    "transport": transport,
                },
            )
            sys.stdout.write(
                f"{received_at} [lead] id={lead_id} company={company!r} variant={lead['form_variant']} delivery=sent transport={transport}\n"
            )
            sys.stdout.flush()
            self._send_json(200, {"ok": True, "id": lead_id})
        except Exception as exc:
            reason = clean_single_line(f"{type(exc).__name__}: {exc}", 200)
            append_jsonl(
                "deliveries.jsonl",
                {
                    "id": lead_id,
                    "timestamp": datetime.now(timezone.utc).isoformat(),
                    "status": "failed",
                    "error": reason,
                },
            )
            sys.stdout.write(
                f"{received_at} [lead] id={lead_id} company={company!r} variant={lead['form_variant']} delivery=failed error={reason}\n"
            )
            sys.stdout.flush()
            self._send_json(502, {"ok": False, "error": "email_failed"})


def main():
    host = os.environ.get("LEAD_BIND_HOST", "127.0.0.1").strip() or "127.0.0.1"
    port_raw = os.environ.get("LEAD_BIND_PORT", "8791").strip()
    port = int(port_raw) if port_raw.isdigit() else 8791
    cfg = resolve_mail_config()
    data_dir().mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer((host, port), LeadIntakeHandler)
    sys.stdout.write(
        f"renaissanceai-lead-intake listening on http://{host}:{port} mail_mode={cfg['mode']}\n"
    )
    sys.stdout.flush()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
