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
  { label: 'Builds', to: '/builds/' },
  { label: 'About', to: '/about' },
];

const withoutTrailingSlash = (path: string) => path.replace(/(.)\/$/, '$1');

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const mobileOpen = openPath === location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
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

  const handleGetStartedClick = () => {
    closeMenu();
    if (location.pathname === '/solutions') {
      document.getElementById('funnel')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (location.pathname === '/local') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/solutions#funnel');
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <img
            src="/brand/ai-renaissance-icon.jpg"
            alt=""
            width={40}
            height={40}
            className="navbar__logo-img"
          />
          <span className="navbar__name">
            The AI <span className="navbar__name-accent">Renaissance</span>
          </span>
        </Link>

        <nav className="navbar__nav" aria-label="Primary">
          <ul
            id="primary-menu"
            className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}
          >
            {NAV_ROUTES.map((item) => {
              const isActive =
                withoutTrailingSlash(location.pathname) === withoutTrailingSlash(item.to);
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
                className="navbar__link navbar__cta"
                onClick={handleGetStartedClick}
              >
                Get Started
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
