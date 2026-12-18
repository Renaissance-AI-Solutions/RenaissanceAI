import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ARCADE_INDEX_URL } from '../data/profile';
import './Navbar.css';

interface NavRouteItem {
  label: string;
  to: string;
}

const NAV_ROUTES: NavRouteItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Classes', to: '/classes' },
  { label: 'About', to: '/about' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isEcoHome = location.pathname === '/';
  const mobileOpen = openPath === location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const closeMenu = () => setOpenPath(null);

  const handleContactClick = () => {
    closeMenu();
    if (location.pathname === '/solutions') {
      document.getElementById('funnel')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (location.pathname === '/classes') {
      document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (location.pathname === '/local') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/solutions#funnel');
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${isEcoHome ? 'navbar--eco' : ''}`}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <svg
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="navbar__logo-icon"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={isEcoHome ? 'logoGradGold' : 'logoGrad'}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={isEcoHome ? '#d6b26e' : '#4f7df9'} />
                <stop offset="100%" stopColor={isEcoHome ? '#b3714a' : '#7c3aed'} />
              </linearGradient>
            </defs>
            <circle
              cx="18"
              cy="18"
              r="17"
              stroke={`url(#${isEcoHome ? 'logoGradGold' : 'logoGrad'})`}
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M12 10h3l3 8 3-8h3L19 26h-2L12 10z"
              fill={`url(#${isEcoHome ? 'logoGradGold' : 'logoGrad'})`}
            />
            <circle
              cx="18"
              cy="18"
              r="3"
              fill={`url(#${isEcoHome ? 'logoGradGold' : 'logoGrad'})`}
              opacity="0.4"
            />
          </svg>
          <span className="navbar__name">
            Renaissance<span className="navbar__name-accent">AI</span>
          </span>
        </Link>

        <nav className="navbar__nav" aria-label="Primary">
          <ul
            id="primary-menu"
            className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}
          >
            {NAV_ROUTES.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                className="navbar__link"
                href={ARCADE_INDEX_URL}
                onClick={closeMenu}
              >
                Games
              </a>
            </li>
            <li>
              <Link
                className={`navbar__link ${location.pathname === '/resume' ? 'navbar__link--active' : ''}`}
                to="/resume"
                aria-current={location.pathname === '/resume' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Resume
              </Link>
            </li>
            <li className="navbar__cta-item">
              <button
                type="button"
                className="navbar__link btn btn-primary navbar__cta"
                onClick={handleContactClick}
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setOpenPath(mobileOpen ? null : location.pathname)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="primary-menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};
