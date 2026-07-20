import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <div className="navbar__brand" onClick={() => scrollTo('hero')}>
          <div className="navbar__logo">
            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="navbar__logo-icon">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4f7df9" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
              </defs>
              <circle cx="18" cy="18" r="17" stroke="url(#logoGrad)" strokeWidth="2" fill="none" />
              <path d="M12 10h3l3 8 3-8h3L19 26h-2L12 10z" fill="url(#logoGrad)" />
              <circle cx="18" cy="18" r="3" fill="url(#logoGrad)" opacity="0.4" />
            </svg>
            <span className="navbar__name">
              Renaissance<span className="navbar__name-accent">AI</span>
            </span>
          </div>
        </div>

        <div className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
          <button className="navbar__link" onClick={() => scrollTo('services')}>Services</button>
          <button className="navbar__link" onClick={() => scrollTo('voice-ai')}>Voice AI</button>
          <button className="navbar__link" onClick={() => scrollTo('local-llm')}>Local LLM</button>
          <button className="navbar__link" onClick={() => scrollTo('why-us')}>Why Us</button>
          <Link className="navbar__link" to="/local" onClick={() => setMobileOpen(false)}>Local Business</Link>
          <Link className="navbar__link" to="/pricing" onClick={() => setMobileOpen(false)}>Pricing</Link>
          <button className="navbar__link btn btn-primary navbar__cta" onClick={() => scrollTo('funnel')}>
            Get Started
          </button>
        </div>

        <button
          className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
};
