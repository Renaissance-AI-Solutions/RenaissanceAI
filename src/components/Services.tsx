import './Services.css';

const services = [
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
                <path d="M7 8l3 3-3 3" />
                <line x1="13" y1="14" x2="17" y2="14" />
            </svg>
        ),
        title: 'Custom Software & CRM',
        description:
            'Get perfectly tailored software, fast. We spin up custom infrastructure including our proprietary RenaissanceCRM, adapted to your exact business requirements.',
        tag: 'Full-Stack',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
        ),
        title: 'n8n Workflow Automation',
        description:
            'Stop wasting hours on repetitive tasks. We connect your isolated tools into seamless, automated data pipelines that run themselves.',
        tag: 'Automation',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
                <rect x="9" y="9" width="6" height="6" />
                <line x1="9" y1="1" x2="9" y2="4" />
                <line x1="15" y1="1" x2="15" y2="4" />
                <line x1="9" y1="20" x2="9" y2="23" />
                <line x1="15" y1="20" x2="15" y2="23" />
                <line x1="20" y1="9" x2="23" y2="9" />
                <line x1="20" y1="14" x2="23" y2="14" />
                <line x1="1" y1="9" x2="4" y2="9" />
                <line x1="1" y1="14" x2="4" y2="14" />
            </svg>
        ),
        title: 'Private, Local LLMs',
        description:
            'Enterprise-grade AI privacy. We architect powerful, localized AI using Apple Silicon RDMA. Your data stays 100% on-premises — zero exfiltration to cloud APIs.',
        tag: 'HIPAA Ready',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
        ),
        title: 'Voice AI Agents',
        description:
            'Deploy intelligent voice assistants that speak naturally, process context, and handle calls 24/7. Secured on local hardware for full compliance.',
        tag: '24/7',
    },
];

export const Services = () => {
    return (
        <section id="services" className="services">
            <div className="container">
                <div className="services__header">
                    <span className="badge">What We Build</span>
                    <h2 className="services__title">
                        Solutions That <span className="gradient-text">Transform</span> Your Business
                    </h2>
                    <p className="services__desc">
                        From custom CRMs to HIPAA-compliant AI — every solution is engineered
                        for your specific workflows, not off-the-shelf.
                    </p>
                </div>

                <div className="services__grid">
                    {services.map((s, i) => (
                        <div key={i} className="service-card" style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="service-card__icon">{s.icon}</div>
                            <span className="service-card__tag">{s.tag}</span>
                            <h3 className="service-card__title">{s.title}</h3>
                            <p className="service-card__desc">{s.description}</p>
                            <div className="service-card__shine" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
