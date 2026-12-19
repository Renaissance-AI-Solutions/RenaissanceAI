# Lead Intake Service (VPS)

Lightweight, zero-dependency Python 3.9 `systemd` service replacing the local Mac Studio `n8n` webhook for `https://renaissanceai.solutions/api/lead-intake`.

## Architecture
- Caddy on `corpus-vps` (`74.208.44.221`) proxies `POST /api/lead-intake` → `http://127.0.0.1:8791`.
- Service binds to loopback only (`127.0.0.1:8791`).
- Every valid lead is durably written to `/var/lib/renaissanceai-leads/leads.jsonl` **before** attempting email delivery.
- Delivery outcomes (`sent` / `failed`) are logged to `/var/lib/renaissanceai-leads/deliveries.jsonl` and `journald`.
- Default mail sender reuses `/etc/belisarius-records.env` (`smtp.ionos.com:465`, `records@records.corpuslaw.us`) via systemd `EnvironmentFile=` (no secrets duplicated in this repo).

## Operations
```bash
# Service status and live logs
ssh corpus-vps 'systemctl status renaissanceai-lead-intake.service'
ssh corpus-vps 'journalctl -u renaissanceai-lead-intake.service -n 50 --no-pager'

# Health check
ssh corpus-vps 'curl -s http://127.0.0.1:8791/healthz'

# View saved leads
ssh corpus-vps 'tail -n 20 /var/lib/renaissanceai-leads/leads.jsonl'
```

## Switching Mail Provider Later
Edit `/etc/renaissanceai-lead-intake.env` (`chmod 600`) and restart the service (`systemctl restart renaissanceai-lead-intake.service`):

- **Resend API** (takes highest priority):
  ```env
  RESEND_API_KEY=re_...
  LEAD_FROM_EMAIL=leads@renaissanceai.solutions
  ```
- **Gmail SMTP (App Password)** or another SMTP provider:
  ```env
  SMTP_HOST=smtp.gmail.com
  SMTP_PORT=465
  SMTP_USER=teakesdev@gmail.com
  SMTP_PASS=<app-password>
  LEAD_FROM_EMAIL=teakesdev@gmail.com
  ```
