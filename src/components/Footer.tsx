import { Link } from 'react-router-dom';
import { ARCADE_INDEX_URL, OWNER, SOCIALS } from '../data/profile';
import { SocialIcon } from './SocialIcons';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__name">
                Renaissance<span className="footer__name-accent">AI</span>
              </span>
            </Link>
            <p className="footer__tagline">
              Practical AI automation for local businesses, hands-on AI education &amp;
              team training, and open agentic infrastructure built by{' '}
              <Link to="/about">{OWNER.name}</Link>.
            </p>
            <p className="footer__site-url">
              <a href={OWNER.siteUrl} target="_blank" rel="noopener noreferrer">
                renaissanceai.solutions
              </a>
            </p>
          </div>

          <div className="footer__links">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/solutions">Solutions</Link></li>
              <li><Link to="/local">Local Business</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/classes">AI Classes</Link></li>
              <li><Link to="/about">About &amp; Projects</Link></li>
              <li><a href={ARCADE_INDEX_URL}>The Arcade</a></li>
              <li><Link to="/resume">Resume</Link></li>
            </ul>
          </div>

          <div className="footer__links">
            <h4>Projects</h4>
            <ul>
              <li>
                <a href="https://corpuslaw.us" target="_blank" rel="noopener noreferrer">
                  Corpus ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/teakesdev/corpus-open"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Corpus Open ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Renaissance-AI-Solutions/consistorium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consistorium ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Renaissance-AI-Solutions/DeepInvestigate"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DeepInvestigate ↗
                </a>
              </li>
              <li>
                <Link to="/about#projects">All 8 projects →</Link>
              </li>
            </ul>
          </div>

          <div className="footer__connect">
            <h4>Connect</h4>
            <ul className="footer__socials">
              {SOCIALS.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    className="footer__social-link"
                  >
                    <SocialIcon id={social.id} size={16} />
                    <span>
                      <strong>{social.shortLabel}</strong>
                      <small>{social.handle}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Link to="/classes#inquire" className="btn btn-primary footer__cta">
              Book an AI Workshop →
            </Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} {OWNER.company}. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href={OWNER.emailHref}>{OWNER.email}</a>
            <span>Built in Mississippi · Engineered for precision</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
