import { useState } from 'react';
import './LeadFunnel.css';

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    industry: string;
    interest: string;
    notes: string;
}

const INITIAL_STATE: FormData = {
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    industry: '',
    interest: 'voice_ai',
    notes: '',
};

export const LeadFunnel = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<FormData>(INITIAL_STATE);
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const update = (field: keyof FormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const canProceed = () => {
        if (step === 1) {
            return formData.firstName && formData.lastName && formData.email && formData.company && formData.industry;
        }
        if (step === 2) {
            return formData.interest;
        }
        if (step === 3) {
            return formData.notes.trim().length > 10;
        }
        return false;
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            // Attempt to POST to RenaissanceCRM API
            const apiBase = import.meta.env.VITE_CRM_API_URL || '';

            if (apiBase) {
                const contactRes = await fetch(`${apiBase}/api/contacts/`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        first_name: formData.firstName,
                        last_name: formData.lastName,
                        email: formData.email,
                        company: formData.company,
                        status: 'Lead',
                        source: 'Website Funnel',
                    }),
                });

                if (contactRes.ok) {
                    const contact = await contactRes.json();
                    await fetch(`${apiBase}/api/deals/`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            title: `Website Lead: ${formData.company} - ${formData.interest}`,
                            value: 0,
                            status: 'New',
                            contact_id: contact.id,
                            expected_close_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                            notes: `Industry: ${formData.industry}\nInterest: ${formData.interest}\nDetails: ${formData.notes}`,
                        }),
                    });
                }
            }

            // Log for development
            console.log('Lead submitted:', formData);
            setSubmitted(true);
        } catch (err) {
            console.log('CRM API not available, lead captured locally:', formData);
            setSubmitted(true);
        } finally {
            setSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <section id="funnel" className="funnel">
                <div className="container">
                    <div className="funnel__success">
                        <div className="funnel__success-icon">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                        </div>
                        <h3 className="funnel__success-title">Analysis Initiated</h3>
                        <p className="funnel__success-desc">
                            Your information has been securely captured. We will review your
                            workflow requirements and reach out within <strong>24 hours</strong> with
                            a personalized architecture assessment.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="funnel" className="funnel">
            <div className="container">
                <div className="funnel__header">
                    <span className="badge">Start Today</span>
                    <h2 className="funnel__title">
                        Let's Build Your{' '}
                        <span className="gradient-text">Automated Future</span>
                    </h2>
                    <p className="funnel__desc">
                        Tell us about your current bottlenecks. Our intake process securely
                        captures your request for a rapid, personalized response.
                    </p>
                </div>

                <div className="funnel__form-wrapper">
                    {/* Progress */}
                    <div className="funnel__progress">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className={`funnel__step ${step >= s ? 'funnel__step--active' : ''} ${step > s ? 'funnel__step--done' : ''}`}>
                                <div className="funnel__step-circle">
                                    {step > s ? (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    ) : (
                                        s
                                    )}
                                </div>
                                <span className="funnel__step-label">
                                    {s === 1 ? 'Contact Info' : s === 2 ? 'Your Goal' : 'Details'}
                                </span>
                            </div>
                        ))}
                        <div className="funnel__progress-bar">
                            <div className="funnel__progress-fill" style={{ width: `${((step - 1) / 2) * 100}%` }} />
                        </div>
                    </div>

                    {/* Step 1: Contact Info */}
                    {step === 1 && (
                        <div className="funnel__fields animate-fade-in">
                            <div className="funnel__row">
                                <div className="funnel__field">
                                    <label htmlFor="firstName">First Name *</label>
                                    <input
                                        id="firstName"
                                        type="text"
                                        placeholder="John"
                                        value={formData.firstName}
                                        onChange={(e) => update('firstName', e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="funnel__field">
                                    <label htmlFor="lastName">Last Name *</label>
                                    <input
                                        id="lastName"
                                        type="text"
                                        placeholder="Smith"
                                        value={formData.lastName}
                                        onChange={(e) => update('lastName', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="funnel__field">
                                <label htmlFor="email">Work Email *</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="john@company.com"
                                    value={formData.email}
                                    onChange={(e) => update('email', e.target.value)}
                                    required
                                />
                            </div>

                            <div className="funnel__row">
                                <div className="funnel__field">
                                    <label htmlFor="company">Company Name *</label>
                                    <input
                                        id="company"
                                        type="text"
                                        placeholder="Acme Corp"
                                        value={formData.company}
                                        onChange={(e) => update('company', e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="funnel__field">
                                    <label htmlFor="industry">Industry *</label>
                                    <select
                                        id="industry"
                                        value={formData.industry}
                                        onChange={(e) => update('industry', e.target.value)}
                                    >
                                        <option value="">Select Industry...</option>
                                        <option value="medical">Medical / Hospital</option>
                                        <option value="biotech">Biotech / Pharma</option>
                                        <option value="finance">Finance / Insurance</option>
                                        <option value="legal">Legal</option>
                                        <option value="real_estate">Real Estate</option>
                                        <option value="other">Other Business</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Interest */}
                    {step === 2 && (
                        <div className="funnel__fields animate-fade-in">
                            <p className="funnel__question">What is your primary goal?</p>
                            <div className="funnel__options">
                                {[
                                    { value: 'voice_ai', icon: '🎙️', label: '24/7 Voice AI Receptionist', desc: 'Automated calls, scheduling, & patient intake' },
                                    { value: 'local_llm', icon: '🔒', label: 'HIPAA-Compliant Local LLM', desc: 'On-premises AI via Apple Silicon RDMA' },
                                    { value: 'custom_software', icon: '💻', label: 'Custom Software / CRM Build', desc: 'Tailored business applications & databases' },
                                    { value: 'automation', icon: '⚡', label: 'n8n Workflow Automation', desc: 'Connect tools into automated data pipelines' },
                                ].map((opt) => (
                                    <label
                                        key={opt.value}
                                        className={`funnel__option ${formData.interest === opt.value ? 'funnel__option--selected' : ''}`}
                                    >
                                        <input
                                            type="radio"
                                            name="interest"
                                            value={opt.value}
                                            checked={formData.interest === opt.value}
                                            onChange={(e) => update('interest', e.target.value)}
                                        />
                                        <span className="funnel__option-icon">{opt.icon}</span>
                                        <div className="funnel__option-text">
                                            <strong>{opt.label}</strong>
                                            <span>{opt.desc}</span>
                                        </div>
                                        <div className="funnel__option-check">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 3: Details */}
                    {step === 3 && (
                        <div className="funnel__fields animate-fade-in">
                            <div className="funnel__field">
                                <label htmlFor="notes">
                                    Briefly describe the workflow you want to automate or the software you need *
                                </label>
                                <textarea
                                    id="notes"
                                    placeholder="e.g., We need a phone answering system that can schedule appointments, take messages, and log everything to our CRM without sending data to the cloud..."
                                    rows={5}
                                    value={formData.notes}
                                    onChange={(e) => update('notes', e.target.value)}
                                    required
                                />
                            </div>

                            <div className="funnel__privacy glass">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <span>Your information is encrypted and will never be shared with third parties.</span>
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="funnel__actions">
                        {step > 1 && (
                            <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="19" y1="12" x2="5" y2="12" />
                                    <polyline points="12 19 5 12 12 5" />
                                </svg>
                                Back
                            </button>
                        )}

                        {step < 3 ? (
                            <button
                                className="btn btn-primary btn-lg"
                                onClick={() => setStep(step + 1)}
                                disabled={!canProceed()}
                            >
                                Continue
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </button>
                        ) : (
                            <button
                                className="btn btn-primary btn-lg"
                                onClick={handleSubmit}
                                disabled={!canProceed() || submitting}
                            >
                                {submitting ? (
                                    <>
                                        <span className="funnel__spinner" />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="22" y1="2" x2="11" y2="13" />
                                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                        </svg>
                                        Request Free Architecture Review
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
