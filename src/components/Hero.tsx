import { useEffect, useRef, useState } from 'react';
import './Hero.css';

export const Hero = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(true);
    }, []);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="hero" ref={heroRef}>
            {/* Animated background elements */}
            <div className="hero__bg">
                <div className="hero__orb hero__orb--1" />
                <div className="hero__orb hero__orb--2" />
                <div className="hero__orb hero__orb--3" />
                <div className="hero__grid" />
            </div>

            <div className={`hero__content container ${visible ? 'hero__content--visible' : ''}`}>
                <div className="hero__badge badge">
                    <span className="hero__badge-dot" />
                    Trusted by Biotech & Medical Organizations
                </div>

                <h1 className="hero__title">
                    Automate. Innovate.{' '}
                    <span className="gradient-text">Secure.</span>
                </h1>

                <p className="hero__subtitle">
                    Bespoke AI Automation and Custom Software Solutions built for industries
                    where <strong>precision and privacy</strong> matter. From intelligent workflows
                    to <strong>local LLMs engineered for HIPAA compliance</strong> powered by Apple&nbsp;Silicon.
                </p>

                <div className="hero__actions">
                    <button className="btn btn-primary btn-lg hero__cta-primary" onClick={() => scrollTo('funnel')}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        Get Your Free Workflow Audit
                    </button>
                    <button className="btn btn-ghost btn-lg" onClick={() => scrollTo('services')}>
                        Explore Our Solutions
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </button>
                </div>

                <div className="hero__trust">
                    <div className="hero__trust-item">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        <span>10+ Years Engineering</span>
                    </div>
                    <div className="hero__trust-item">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        <span>HIPAA-Ready</span>
                    </div>
                    <div className="hero__trust-item">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                        </svg>
                        <span>Biotech & Medical</span>
                    </div>
                </div>
            </div>

            <div className="hero__scroll-indicator" onClick={() => scrollTo('services')}>
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-wheel" />
                </div>
            </div>
        </section>
    );
};
