import { Link, useLocation } from 'react-router-dom';
import './Footer.css';

const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export const Footer = () => {
    const location = useLocation();
    const isEcoHome = location.pathname === '/';

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <span className="footer__name">
                                Renaissance<span className="footer__name-accent">AI</span>
                            </span>
                        </div>
                        {isEcoHome ? (
                            <p className="footer__tagline">
                                The AI Renaissance: a collection of tools for AI agents,
                                builders, and the emerging agentic economy.
                            </p>
                        ) : (
                            <p className="footer__tagline">
                                Bespoke AI Automation & Custom Software for industries
                                where precision and privacy matter.
                            </p>
                        )}
                    </div>

                    {isEcoHome ? (
                        <>
                            <div className="footer__links">
                                <h4>Projects</h4>
                                <a href="https://corpuslaw.us" target="_blank" rel="noopener noreferrer">Corpus ↗</a>
                                <a href="https://github.com/Renaissance-AI-Solutions/consistorium" target="_blank" rel="noopener noreferrer">Consistorium ↗</a>
                                <Link to="/solutions">Renaissance AI Solutions</Link>
                            </div>
                            <div className="footer__links">
                                <h4>Ecosystem</h4>
                                <a href="#projects">Projects</a>
                                <a href="#studio">Studio</a>
                                <a href="https://www.youtube.com/@TheAIRenaissance" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                                <a href="https://x.com/AnAIRenaissance" target="_blank" rel="noopener noreferrer">X ↗</a>
                            </div>
                        </>
                    ) : (
                        <>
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
                                <Link to="/">The AI Renaissance (home)</Link>
                                <a href="https://www.youtube.com/@TheAIRenaissance" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                                <a href="https://x.com/AnAIRenaissance" target="_blank" rel="noopener noreferrer">X ↗</a>
                                <a href="https://renaissanceai.solutions">renaissanceai.solutions</a>
                            </div>
                        </>
                    )}

                    <div className="footer__contact">
                        <h4>{isEcoHome ? 'Solutions' : 'Get Started'}</h4>
                        {isEcoHome ? (
                            <p>The studio behind these projects also builds for clients.</p>
                        ) : (
                            <p>Ready to transform your workflows?</p>
                        )}
                        {isEcoHome ? (
                            <Link to="/solutions" className="btn btn-primary" style={{ display: 'inline-block' }}>
                                Visit Renaissance AI Solutions
                            </Link>
                        ) : (
                            <button className="btn btn-primary" onClick={() => {
                                if (location.pathname !== '/solutions') {
                                    window.location.assign('/solutions#funnel');
                                    return;
                                }
                                scrollTo('funnel');
                            }}>
                                Request a Free Audit
                            </button>
                        )}
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>&copy; {new Date().getFullYear()} Renaissance AI. All rights reserved.</p>
                    <div className="footer__bottom-links">
                        <a href="https://www.youtube.com/@TheAIRenaissance" target="_blank" rel="noopener noreferrer">youtube.com/@TheAIRenaissance</a>
                        <a href="https://x.com/AnAIRenaissance" target="_blank" rel="noopener noreferrer">x.com/AnAIRenaissance</a>
                        <span>Built with precision in the USA</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
