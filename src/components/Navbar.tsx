import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './Navbar.css';

const COMPANY_LINKS: { label: string; id?: string; to?: string }[] = [
  { label: 'Services', id: 'services' },
  { label: 'Voice AI', id: 'voice-ai' },
  { label: 'Local LLM', id: 'local-llm' },
  { label: 'Why Us', id: 'why-us' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Local Business', to: '/local' },
];

const ECO_LINKS = [
  { label: 'Projects', hash: '#projects' },
  { label: 'Studio', hash: '#studio' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isEcoHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isEcoHome && location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location, isEcoHome]);

  const scrollToId = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/solutions') {
      navigate('/solutions');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <div className="navbar__brand" onClick={() => navigate('/')}>
          <div className="navbar__logo">
            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="navbar__logo-icon">
              <defs>
                <linearGradient id={isEcoHome ? 'logoGradGold' : 'logoGrad'} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isEcoHome ? '#d6b26e' : '#4f7df9'} />
                  <stop offset="100%" stopColor={isEcoHome ? '#b3714a' : '#7c3aed'} />
                </linearGradient>
              </defs>
              <circle cx="18" cy="18" r="17" stroke={`url(#${isEcoHome ? 'logoGradGold' : 'logoGrad'})`} strokeWidth="2" fill="none" />
              <path d="M12 10h3l3 8 3-8h3L19 26h-2L12 10z" fill={`url(#${isEcoHome ? 'logoGradGold' : 'logoGrad'})`} />
              <circle cx="18" cy="18" r="3" fill={`url(#${isEcoHome ? 'logoGradGold' : 'logoGrad'})`} opacity="0.4" />
            </svg>
            <span className="navbar__name">
              Renaissance<span className="navbar__name-accent">AI</span>
            </span>
          </div>
        </div>

        {isEcoHome ? (
          /* Ecosystem nav — anchors on the homepage */
          <div className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
            {ECO_LINKS.map((l) => (
              <a key={l.label} className="navbar__link" href={l.hash} onClick={() => setMobileOpen(false)}>
                {l.label}
              </a>
            ))}
            <a
              className="navbar__link"
              href="https://www.youtube.com/@TheAIRenaissance"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              YouTube
            </a>
            <a
              className="navbar__link"
              href="https://x.com/AnAIRenaissance"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              X
            </a>
            <Link
              className="navbar__link btn btn-primary navbar__cta"
              to="/solutions"
              onClick={() => setMobileOpen(false)}
            >
              Solutions
            </Link>
          </div>
        ) : (
          /* Company nav — sections live on /solutions */
          <div className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
            {COMPANY_LINKS.map((l) =>
              l.to ? (
                <Link key={l.label} className="navbar__link" to={l.to} onClick={() => setMobileOpen(false)}>
                  {l.label}
                </Link>
              ) : (
                <button key={l.label} className="navbar__link" onClick={() => scrollToId(l.id!)}>
                  {l.label}
                </button>
              )
            )}
            <button
              className="navbar__link btn btn-primary navbar__cta"
              onClick={() => scrollToId('funnel')}
            >
              Get Started
            </button>
          </div>
        )}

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
