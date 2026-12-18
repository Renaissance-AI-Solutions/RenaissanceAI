import './LocalLLM.css';

export const LocalLLM = () => {
    return (
        <section id="local-llm" className="local-llm">
            <div className="container">
                <div className="local-llm__grid">
                    <div className="local-llm__visual">
                        <div className="server-diagram">
                            <div className="server-diagram__shield">
                                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="url(#shieldGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <defs>
                                        <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#ecd39c" />
                                            <stop offset="100%" stopColor="#b3714a" />
                                        </linearGradient>
                                    </defs>
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                </svg>
                                <div className="server-diagram__chip">
                                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
                                </div>
                            </div>

                            <div className="server-diagram__labels">
                                <div className="server-label server-label--1">
                                    <span className="server-label__dot" />
                                    Apple Silicon M-Series
                                </div>
                                <div className="server-label server-label--2">
                                    <span className="server-label__dot server-label__dot--purple" />
                                    RDMA High-Bandwidth
                                </div>
                                <div className="server-label server-label--3">
                                    <span className="server-label__dot server-label__dot--green" />
                                    On-Premises Only
                                </div>
                            </div>

                            <div className="server-diagram__ring server-diagram__ring--1" />
                            <div className="server-diagram__ring server-diagram__ring--2" />
                        </div>
                    </div>

                    <div className="local-llm__text">
                        <span className="badge">HIPAA-Ready</span>
                        <h2 className="local-llm__title">
                            The Power of AI.{' '}
                            <span className="gradient-text">Zero Data Exfiltration.</span>
                        </h2>
                        <p className="local-llm__desc">
                            We utilize high-bandwidth <strong>Apple Silicon RDMA</strong> to run
                            Llama-3 and Mistral-class models entirely on bare-metal hardware
                            inside your facility. This means <strong>zero data packets</strong> are
                            sent to OpenAI, Google, or any third-party API.
                        </p>

                        <div className="local-llm__features">
                            <div className="feature-item">
                                <div className="feature-item__icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <div className="feature-item__content">
                                    <strong>Built for HIPAA Compliance</strong>
                                    <span>Local-first architecture that supports your compliance program</span>
                                </div>
                            </div>

                            <div className="feature-item">
                                <div className="feature-item__icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <div className="feature-item__content">
                                    <strong>AI-Powered Medical Record Indexing</strong>
                                    <span>Intelligent document processing that stays on your network</span>
                                </div>
                            </div>

                            <div className="feature-item">
                                <div className="feature-item__icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <div className="feature-item__content">
                                    <strong>Patient Communication Automation</strong>
                                    <span>Secure, local voice & text AI for patient interactions</span>
                                </div>
                            </div>

                            <div className="feature-item">
                                <div className="feature-item__icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <div className="feature-item__content">
                                    <strong>Bare-Metal Performance</strong>
                                    <span>No cloud latency — instant inference on Apple Silicon hardware</span>
                                </div>
                            </div>
                        </div>

                        <div className="local-llm__callout glass-strong">
                            <span className="local-llm__callout-icon">🏥</span>
                            <p>
                                <strong>For Hospitals & Medical Facilities:</strong> We understand
                                the rigid data structures, audit trails, and compliance needs of
                                healthcare. Our ELN/LIMS background means we speak your language.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
