import './WhyUs.css';

export const WhyUs = () => {
    return (
        <section id="why-us" className="why-us">
            <div className="container">
                <div className="why-us__grid">
                    <div className="why-us__text">
                        <span className="badge">Why Renaissance AI</span>
                        <h2 className="why-us__title">
                            Deep Engineering Meets{' '}
                            <span className="gradient-text">Next-Gen AI</span>
                        </h2>
                        <p className="why-us__desc">
                            With nearly a decade of software engineering experience specializing
                            in complex <strong>Biotech environments</strong> — including ELN (Electronic Lab Notebooks)
                            and LIMS (Laboratory Information Management Systems) — we don't just
                            use wrappers. We build <strong>robust, custom software</strong> and automated
                            workflows tailored perfectly to your business logic.
                        </p>
                        <p className="why-us__desc">
                            Our founder brings extensive experience automating workflows and building
                            mission-critical software in regulated industries, ensuring every solution
                            meets the highest standards of <strong>reliability, compliance, and performance</strong>.
                        </p>

                        <div className="why-us__stats">
                            <div className="why-us__stat">
                                <span className="why-us__stat-num">10+</span>
                                <span className="why-us__stat-label">Years of Engineering</span>
                            </div>
                            <div className="why-us__stat">
                                <span className="why-us__stat-num">100%</span>
                                <span className="why-us__stat-label">Custom Solutions</span>
                            </div>
                            <div className="why-us__stat">
                                <span className="why-us__stat-num">0</span>
                                <span className="why-us__stat-label">Data Exfiltration</span>
                            </div>
                        </div>
                    </div>

                    <div className="why-us__visual">
                        <div className="transformation">
                            <div className="transformation__before">
                                <div className="transformation__label">Before</div>
                                <div className="transformation__chaos">
                                    <div className="chaos-node" style={{ top: '10%', left: '10%' }}>📧</div>
                                    <div className="chaos-node" style={{ top: '60%', left: '5%' }}>📊</div>
                                    <div className="chaos-node" style={{ top: '20%', left: '70%' }}>📁</div>
                                    <div className="chaos-node" style={{ top: '70%', left: '65%' }}>📋</div>
                                    <div className="chaos-node" style={{ top: '40%', left: '40%' }}>🔄</div>
                                    <svg className="chaos-lines" viewBox="0 0 200 200" fill="none" stroke="rgba(239,68,68,0.3)" strokeWidth="1.5">
                                        <path d="M30 30 Q100 80 150 40" strokeDasharray="4 4" />
                                        <path d="M20 130 Q80 100 90 90" strokeDasharray="4 4" />
                                        <path d="M150 40 Q120 120 140 150" strokeDasharray="4 4" />
                                        <path d="M90 90 Q60 150 20 130" strokeDasharray="4 4" />
                                        <path d="M140 150 Q100 100 30 30" strokeDasharray="4 4" />
                                    </svg>
                                </div>
                            </div>

                            <div className="transformation__arrow">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                                <span>Renaissance AI</span>
                            </div>

                            <div className="transformation__after">
                                <div className="transformation__label transformation__label--success">After</div>
                                <div className="transformation__flow">
                                    <div className="flow-node">
                                        <span>📥</span>
                                        <small>Input</small>
                                    </div>
                                    <div className="flow-connector" />
                                    <div className="flow-node flow-node--ai">
                                        <span>🤖</span>
                                        <small>AI Process</small>
                                    </div>
                                    <div className="flow-connector" />
                                    <div className="flow-node">
                                        <span>📤</span>
                                        <small>Output</small>
                                    </div>
                                    <div className="flow-connector" />
                                    <div className="flow-node flow-node--crm">
                                        <span>💾</span>
                                        <small>CRM</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
