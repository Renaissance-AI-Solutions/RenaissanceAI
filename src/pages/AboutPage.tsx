import { Link } from 'react-router-dom';
import {
  ARCADE_CONTROLS_SUMMARY,
  ARCADE_INDEX_URL,
  CREDENTIALS,
  GAMES,
  OWNER,
  PROJECTS,
  SOCIALS,
  type ProjectStatus,
} from '../data/profile';
import { SocialIcon } from '../components/SocialIcons';
import { usePageMeta } from '../hooks/usePageMeta';
import './AboutPage.css';

const STATUS_CLASS: Record<ProjectStatus, string> = {
  live: 'about-chip--live',
  oss: 'about-chip--oss',
  active: 'about-chip--active',
  private: 'about-chip--private',
};

export function AboutPage() {
  usePageMeta(
    'About Tyler Eakes & Projects — The AI Renaissance',
    'Tyler Eakes — founder of Renaissance AI Solutions and The AI Renaissance. From chemistry and biotech LIMS/cheminformatics to production MCP legal infrastructure, multi-agent governance, local LLMs, and browser games.'
  );

  return (
    <main id="main-content" tabIndex={-1} className="about-page">
      {/* Hero & Founder Story */}
      <section className="about-hero">
        <div className="container">
          <span className="about-badge">Founder &amp; Builder · Renaissance AI Solutions</span>
          <h1 className="about-hero__title">
            {OWNER.name} &amp;{' '}
            <span className="about-gold-text">The AI Renaissance</span>
          </h1>
          <p className="about-hero__lede">
            From chemistry labs and regulated biotech software to production AI systems,
            privacy-conscious local LLM infrastructure, and agentic developer tools.
          </p>

          <div className="about-story">
            <div className="about-story__arc">
              <div className="about-story__step">
                <span className="about-story__step-num">01</span>
                <h2>Chemistry Foundations</h2>
                <p>
                  B.S. in Chemistry from Mississippi State University and graduate study in
                  Medicinal Chemistry at the University of Mississippi — learning how complex
                  systems behave when precision is non-negotiable.
                </p>
              </div>
              <div className="about-story__step">
                <span className="about-story__step-num">02</span>
                <h2>Cheminformatics &amp; Biotech LIMS</h2>
                <p>
                  Built molecular graph algorithms at Scilligence in Cambridge, led Benchling ELN
                  and instrument automation at Sangamo Therapeutics, and owned the mission-critical
                  LIMS through COVID and monkeypox scaling at Renegade.bio in Berkeley.
                </p>
              </div>
              <div className="about-story__step">
                <span className="about-story__step-num">03</span>
                <h2>Agentic Systems &amp; Local AI</h2>
                <p>
                  Returned home to Mississippi to run Renaissance AI Solutions — shipping custom
                  automation, HIPAA-ready local LLMs, legal MCP infrastructure, and open-source
                  agent tooling.
                </p>
              </div>
            </div>
          </div>

          <div className="about-hero__actions">
            <Link to="/solutions#funnel" className="about-btn about-btn--solid">
              Work With Us →
            </Link>
            <Link to="/solutions" className="about-btn about-btn--ghost">
              Explore Solutions
            </Link>
            <Link to="/resume" className="about-btn about-btn--ghost">
              View Resume
            </Link>
          </div>
        </div>
      </section>

      {/* Credentials & Proof Strip */}
      <section className="about-credentials" aria-labelledby="credentials-heading">
        <div className="container">
          <div className="about-section-head">
            <span className="about-badge">Verified Track Record</span>
            <h2 id="credentials-heading">Credentials, Hackathons &amp; Agentic Output</h2>
          </div>

          <div className="about-credentials__grid">
            {CREDENTIALS.map((cred) => (
              <article key={cred.id} className="about-cred-card">
                <h3>{cred.title}</h3>
                <p className="about-cred-card__sub">{cred.subtitle}</p>
                <p className="about-cred-card__detail">{cred.detail}</p>
                {cred.href && (
                  <a
                    href={cred.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="about-cred-card__link"
                  >
                    {cred.linkLabel ?? 'Learn more'} ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Projects Grid */}
      <section className="about-projects" id="projects" aria-labelledby="projects-heading">
        <div className="container">
          <div className="about-section-head">
            <span className="about-badge">Portfolio &amp; Infrastructure</span>
            <h2 id="projects-heading">Projects Built Under The AI Renaissance</h2>
            <p className="about-section-sub">
              {PROJECTS.length} projects spanning production platforms, open-source developer tools,
              engineering tests for AI models, governance infrastructure, and internal systems — built
              and operated directly.
            </p>
          </div>

          <div className="about-projects__grid">
            {PROJECTS.map((project) => (
              <article key={project.id} className="about-project-card">
                {project.image && project.wordmark ? (
                  <div className="about-project-card__media about-project-card__media--cursus">
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? `${project.name} emblem`}
                      className="about-project-card__cursus-logo"
                    />
                    <img
                      src={project.wordmark}
                      alt={project.wordmarkAlt ?? `${project.name} wordmark`}
                      className="about-project-card__cursus-wordmark"
                    />
                  </div>
                ) : (
                  project.image && (
                    <div
                      className={`about-project-card__media${
                        project.id === 'corpus-open'
                          ? ' about-project-card__media--legal-kit'
                          : project.id === 'corpus-open-hermes'
                            ? ' about-project-card__media--hermes'
                            : ''
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? `${project.name} graphic`}
                      />
                    </div>
                  )
                )}

                <div className="about-project-card__body">
                  <div className="about-project-card__top">
                    <span className="about-project-card__cat">{project.category}</span>
                    <span className={`about-chip ${STATUS_CLASS[project.status]}`}>
                      {project.statusLabel}
                    </span>
                  </div>

                  <h3>{project.name}</h3>
                  <p className="about-project-card__tagline">{project.tagline}</p>
                  <p className="about-project-card__desc">{project.description}</p>

                  <ul className="about-project-card__highlights">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="about-project-card__tech" aria-label="Technologies used">
                    {project.tech.map((t) => (
                      <span key={t} className="about-tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="about-project-card__footer">
                    {project.note && (
                      <span className="about-project-card__note">{project.note}</span>
                    )}
                    {project.links.length > 0 && (
                      <div className="about-project-card__links">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target={link.external ? '_blank' : undefined}
                            rel={link.external ? 'noopener noreferrer' : undefined}
                            className="about-project-link"
                          >
                            {link.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The Arcade / Browser Games */}
      <section className="about-arcade" id="arcade" aria-labelledby="arcade-heading">
        <div className="container">
          <div className="about-section-head">
            <span className="about-badge">Play In Your Browser</span>
            <h2 id="arcade-heading">The Arcade</h2>
            <p className="about-section-sub">
              Three original browser games — free to play with no account required.{' '}
              {ARCADE_CONTROLS_SUMMARY}
            </p>
          </div>

          <div className="about-arcade__grid">
            {GAMES.map((game) => (
              <article key={game.slug} className="about-game-card">
                <div className="about-game-card__media">
                  <img src={game.image} alt={game.alt} loading="lazy" />
                </div>
                <div className="about-game-card__body">
                  <span className="about-game-card__genre">{game.genre}</span>
                  <h3>{game.title}</h3>
                  <p className="about-game-card__desc">{game.description}</p>
                  <p className="about-game-card__controls">{game.controlsNote}</p>
                  <a href={game.href} className="about-btn about-btn--solid about-game-card__btn">
                    Play {game.title} →
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="about-arcade__all">
            <a href={ARCADE_INDEX_URL} className="about-btn about-btn--ghost">
              Open Full Arcade Shelf (/games) →
            </a>
          </div>
        </div>
      </section>

      {/* Channel & Socials */}
      <section className="about-socials" aria-labelledby="socials-heading">
        <div className="container">
          <div className="about-section-head">
            <span className="about-badge">The AI Renaissance Channel &amp; Profiles</span>
            <h2 id="socials-heading">Follow the Builds &amp; Get in Touch</h2>
          </div>

          <div className="about-socials__grid">
            {SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                className="about-social-card"
              >
                <span className="about-social-card__icon">
                  <SocialIcon id={social.id} size={22} />
                </span>
                <span className="about-social-card__text">
                  <strong>{social.label}</strong>
                  <span>{social.handle}</span>
                </span>
                <span className="about-social-card__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>

          <div className="about-bottom-cta">
            <div>
              <h2>Want to build together or deploy AI in your business?</h2>
              <p>
                Whether you need an automated business workflow, a private local LLM deployment,
                or an engineer who ships from spec to production.
              </p>
            </div>
            <div className="about-bottom-cta__actions">
              <Link to="/solutions#funnel" className="about-btn about-btn--solid">
                Work With Us →
              </Link>
              <Link to="/resume" className="about-btn about-btn--ghost">
                View Resume
              </Link>
              <a href={OWNER.emailHref} className="about-btn about-btn--ghost">
                Email Tyler
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
