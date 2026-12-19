import { Link } from 'react-router-dom';
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  MEDIA_AND_COMMUNITY,
  OWNER,
  PROJECTS,
  SKILLS,
  SOCIALS,
} from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';
import './ResumePage.css';

export function ResumePage() {
  usePageMeta(
    'Resume — Tyler Eakes | Renaissance AI Solutions',
    'Resume of Tyler Eakes — Agentic Systems Engineer & AI Consultant at Renaissance AI Solutions. Multi-agent systems, MCP servers, n8n/CRM automation, HIPAA-ready local LLMs, and biotech LIMS/cheminformatics.'
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <main id="main-content" tabIndex={-1} className="resume-page">
      <div className="container">
        {/* Action bar (hidden on print) */}
        <div className="resume-actions no-print">
          <div className="resume-actions__left">
            <span className="resume-badge">Curriculum Vitae</span>
            <p>Clean printable resume · No phone number published</p>
          </div>
          <div className="resume-actions__buttons">
            <a
              href={OWNER.resumePdfUrl}
              download
              className="resume-btn resume-btn--solid"
            >
              Download PDF ↓
            </a>
            <button
              type="button"
              className="resume-btn resume-btn--ghost"
              onClick={handlePrint}
            >
              Print
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <article className="resume-sheet">
          <header className="resume-header">
            <div>
              <h1>{OWNER.name}</h1>
              <p className="resume-header__title">
                {OWNER.title} · {OWNER.company}
              </p>
            </div>
            <ul className="resume-header__links" aria-label="Verified public profiles and contact">
              <li>
                <a href={OWNER.siteUrl} target="_blank" rel="noopener noreferrer">
                  renaissanceai.solutions
                </a>
              </li>
              <li>
                <a href="https://cursus.build" target="_blank" rel="noopener noreferrer">
                  cursus.build
                </a>
              </li>
              <li>
                <a href={OWNER.emailHref}>{OWNER.email}</a>
              </li>
              {SOCIALS.filter((s) => s.id !== 'email').map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}: {s.handle}
                  </a>
                </li>
              ))}
              <li>
                <a href={OWNER.paxelReportUrl} target="_blank" rel="noopener noreferrer">
                  YC Paxel 2026 Report
                </a>
              </li>
            </ul>
          </header>

          {/* Summary */}
          <section className="resume-section" aria-labelledby="res-summary">
            <h2 id="res-summary">Summary</h2>
            <p className="resume-summary">{OWNER.summary}</p>
          </section>

          {/* Media & Portfolio */}
          <section className="resume-section" aria-labelledby="res-media">
            <h2 id="res-media">Media &amp; Portfolio</h2>
            <div className="resume-media-grid">
              {MEDIA_AND_COMMUNITY.map((item) => (
                <div key={item.id} className="resume-media-item">
                  <h3>{item.title}</h3>
                  <p className="resume-media-item__format">{item.format}</p>
                  <p className="resume-media-item__desc">{item.description}</p>
                  <p className="resume-media-item__link no-print">
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.linkLabel} ↗
                      </a>
                    ) : item.staticAsset ? (
                      <a href={item.href}>{item.linkLabel} →</a>
                    ) : (
                      <Link to={item.href}>{item.linkLabel} →</Link>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="resume-section" aria-labelledby="res-exp">
            <h2 id="res-exp">Experience</h2>
            <div className="resume-exp-list">
              {EXPERIENCE.map((job) => (
                <div key={job.id} className="resume-job">
                  <div className="resume-job__head">
                    <div>
                      <h3>{job.role}</h3>
                      <p className="resume-job__company">
                        {job.company}
                        {job.location ? ` · ${job.location}` : ''}
                      </p>
                    </div>
                    <span className="resume-job__period">{job.period}</span>
                  </div>
                  <ul>
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="resume-section" aria-labelledby="res-projects">
            <h2 id="res-projects">Selected Projects</h2>
            <div className="resume-projects-list">
              {PROJECTS.map((project) => (
                <div key={project.id} className="resume-project">
                  <div className="resume-project__head">
                    <h3>{project.name}</h3>
                    <span className="resume-project__status">{project.statusLabel}</span>
                  </div>
                  <p>{project.description}</p>
                  <div className="resume-project__meta">
                    {project.note && <span className="resume-project__note">{project.note}</span>}
                    {project.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target={l.external ? '_blank' : undefined}
                        rel={l.external ? 'noopener noreferrer' : undefined}
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="resume-section" aria-labelledby="res-skills">
            <h2 id="res-skills">Technical Skills</h2>
            <div className="resume-skills-list">
              {SKILLS.map((group) => (
                <div key={group.category} className="resume-skill-row">
                  <strong>{group.category}:</strong>{' '}
                  <span>{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Hackathons */}
          <section className="resume-section" aria-labelledby="res-edu">
            <h2 id="res-edu">Education &amp; Hackathons</h2>
            <div className="resume-edu-grid">
              <div>
                <h3>Education</h3>
                <ul className="resume-edu-list">
                  {EDUCATION.map((edu) => (
                    <li key={edu.institution}>
                      <strong>{edu.institution}</strong> — {edu.credential} ({edu.period})
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Hackathons &amp; Recognition</h3>
                <ul className="resume-edu-list">
                  {CREDENTIALS.map((cred) => (
                    <li key={cred.id}>
                      <strong>{cred.title}</strong> — {cred.subtitle}
                      {cred.href && (
                        <>
                          {' '}
                          (
                          <a href={cred.href} target="_blank" rel="noopener noreferrer">
                            {cred.linkLabel ?? 'link'}
                          </a>
                          )
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
