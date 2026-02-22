import './Footer.css';

export const Footer = () => {
    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="footer__logo-icon">
                                <defs>
                                    <linearGradient id="footerLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#4f7df9" />
                                        <stop offset="100%" stopColor="#7c3aed" />
                                    </linearGradient>
                                </defs>
                                <circle cx="18" cy="18" r="17" stroke="url(#footerLogoGrad)" strokeWidth="2" fill="none" />
                                <path d="M12 10h3l3 8 3-8h3L19 26h-2L12 10z" fill="url(#footerLogoGrad)" />
                                <circle cx="18" cy="18" r="3" fill="url(#footerLogoGrad)" opacity="0.4" />
                            </svg>
                            <span className="footer__name">
                                Renaissance<span className="footer__name-accent">AI</span>
                            </span>
                        </div>
                        <p className="footer__tagline">
                            Bespoke AI Automation & Custom Software for industries where
                            precision and privacy matter.
                        </p>
                    </div>

                    <div className="footer__links">
                        <h4>Solutions</h4>
                        <button onClick={() => scrollTo('services')}>Custom Software</button>
                        <button onClick={() => scrollTo('services')}>n8n Automation</button>
                        <button onClick={() => scrollTo('local-llm')}>Local LLMs</button>
                        <button onClick={() => scrollTo('voice-ai')}>Voice AI</button>
                    </div>

                    <div className="footer__links">
                        <h4>Company</h4>
                        <button onClick={() => scrollTo('why-us')}>About Us</button>
                        <button onClick={() => scrollTo('funnel')}>Contact</button>
                        <a href="https://renaissanceai.solutions">renaissanceai.solutions</a>
                    </div>

                    <div className="footer__contact">
                        <h4>Get Started</h4>
                        <p>Ready to transform your workflows?</p>
                        <button className="btn btn-primary" onClick={() => scrollTo('funnel')}>
                            Request a Free Audit
                        </button>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>&copy; {new Date().getFullYear()} Renaissance AI Solutions. All rights reserved.</p>
                    <div className="footer__bottom-links">
                        <span>Built with precision in the USA</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
