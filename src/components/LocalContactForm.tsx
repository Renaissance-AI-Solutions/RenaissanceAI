import { useState } from 'react';

type Status = 'idle' | 'submitting' | 'done' | 'error';

export const LocalContactForm = () => {
    const [name, setName] = useState('');
    const [business, setBusiness] = useState('');
    const [contact, setContact] = useState(''); // email or phone
    const [status, setStatus] = useState<Status>('idle');

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !business.trim() || !contact.trim()) return;
        setStatus('submitting');
        const isEmail = contact.includes('@');
        try {
            const res = await fetch('/api/lead-intake', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    first_name: name.trim().split(/\s+/)[0],
                    last_name: name.trim().split(/\s+/).slice(1).join(' ') || undefined,
                    email: isEmail ? contact.trim() : undefined,
                    phone: isEmail ? undefined : contact.trim(),
                    company: business.trim(),
                    interest: 'local_website',
                    industry: 'local_business',
                    form_variant: 'local',
                }),
            });
            setStatus(res.ok ? 'done' : 'error');
        } catch {
            setStatus('error');
        }
    };

    if (status === 'done') {
        return <p className="local__form-done">Got it — we'll reach out within one business day. Talk soon!</p>;
    }

    return (
        <form className="local__form" onSubmit={submit}>
            <input aria-label="Your name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input aria-label="Business name" placeholder="Business name" value={business} onChange={(e) => setBusiness(e.target.value)} required />
            <input aria-label="Email or phone" placeholder="Email or phone" value={contact} onChange={(e) => setContact(e.target.value)} required />
            <button className="btn btn-primary btn-lg" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending…' : 'Get my free website'}
            </button>
            {status === 'error' && (
                <p className="local__form-error" role="alert">
                    That didn't go through. Email us directly at{' '}
                    <a href="mailto:teakesdev@gmail.com">teakesdev@gmail.com</a> and we'll take it from there.
                </p>
            )}
        </form>
    );
};
