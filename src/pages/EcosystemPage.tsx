import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import './EcosystemPage.css';

type Status = 'live' | 'oss' | 'soon';

const statusChip: Record<Status, { label: string; cls: string }> = {
  live: { label: 'Live', cls: 'eco-status--live' },
  oss: { label: 'Open Source · Live', cls: 'eco-status--oss' },
  soon: { label: 'Coming Soon', cls: 'eco-status--soon' },
};

function Status({ s }: { s: Status }) {
  const c = statusChip[s];
  return <span className={`eco-status ${c.cls}`}>{c.label}</span>;
}

/* Full-width chapter card with an image plate (real brand assets only). */
function ImageCard(props: {
  num: string;
  name: string;
  tagline: string;
  desc: string;
  img?: string;
  alt?: string;
  href: string;
  external?: boolean;
  status: Status;
}) {
  const inner = (
    <>
      <Status s={props.status} />
      <div className="eco-card__media">
        {props.img && <img src={props.img} alt={props.alt ?? ''} loading="lazy" />}
      </div>
      <div className="eco-card__body">
        <h3>{props.name}</h3>
        <p className="eco-card__tagline">{props.tagline}</p>
        <p className="eco-card__desc">{props.desc}</p>
      </div>
    </>
  );
  return (
    <article className="eco-card eco-card--link" id={`project-${props.num}`}>
      {props.external ? (
        <a
          className="card-link-wrap"
          style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {inner}
        </a>
      ) : (
        <Link
          to={props.href}
          style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
        >
          {inner}
        </Link>
      )}
    </article>
  );
}

/* Chapter head numbering mirrors the stack order. */
function ChapterHead({ n, title }: { n: string; title: string }) {
  return (
    <div className="eco-chapter-head">
      <h2>{title}</h2>
      <span className="eco-chapter-num">{n}</span>
    </div>
  );
}

export function EcosystemPage() {
  usePageMeta(
    'The AI Renaissance — Infrastructure for the Agentic Economy',
    'A small research and product studio building tools for AI agents, builders, and the emerging agentic economy — from legal infrastructure to multi-agent coordination.'
  );

  return (
    <main className="eco">
      {/* ---------- HERO ---------- */}
      <header className="eco-hero">
        <p className="eco-kicker">The AI Renaissance</p>
        <h1 className="eco-display eco-hero__title">
          Building infrastructure for the <em>AI Renaissance</em>.
        </h1>
        <p className="eco-hero__lede">
          A collection of tools for AI agents, builders, and the emerging agentic
          economy.
        </p>
        <aside className="eco-hero__aside">
          <strong>We are a small research &amp; product studio.</strong> Each project
          below is a piece of the next software economy — built independently,
          released when it is ready.
        </aside>
        <div className="eco-cta-row">
          <a
            className="eco-btn eco-btn--ghost"
            href="https://www.youtube.com/@TheAIRenaissance"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube →
          </a>
          <a
            className="eco-btn eco-btn--ghost"
            href="https://x.com/AnAIRenaissance"
            target="_blank"
            rel="noopener noreferrer"
          >
            X →
          </a>
        </div>
      </header>

      {/* ---------- STACK STRIP ---------- */}
      <section className="eco-stack" aria-label="How the projects fit together">
        <div className="eco-stack__flow">
          <span className="eco-stack__step">Discover tools</span>
          <span className="eco-stack__arrow">→</span>
          <span className="eco-stack__step">Coordinate agents</span>
          <span className="eco-stack__arrow">→</span>
          <span className="eco-stack__step">Establish an organization</span>
          <span className="eco-stack__arrow">→</span>
          <span className="eco-stack__step">Operate it</span>
        </div>
        <p className="eco-stack__maps">
          Discovery&nbsp;project → Consistorium → Corpus → Cursus
        </p>
      </section>

      {/* ---------- PROJECT CHAPTERS ---------- */}
      <section className="eco-projects" id="projects">
        {/* Corpus — establishing an organization */}
        <ChapterHead n="I" title="Corpus" />
        <ImageCard
          num="corpus"
          name="CORPUS"
          tagline="Legal infrastructure for AI agents."
          desc="Formation, legal knowledge, and compliance workflows."
          img="/projects/corpus/phrase.png"
          alt="CORPUS gold column-letter wordmark: The law, open. The work, done."
          href="https://corpuslaw.us"
          external
          status="live"
        />

        <div style={{ height: 'var(--space-16)' }} />

        {/* Consistorium — coordinating agents */}
        <ChapterHead n="II" title="Consistorium" />
        <ImageCard
          num="consistorium"
          name="CONSISTORIUM"
          tagline="Continuity for multi-agent development."
          desc="Persistent project context, handoffs, and coordination."
          img="/projects/consistorium/graphic.png"
          alt="CONSISTORIUM title card: a round council table beneath a golden astrolabe emblem in a dark purple hall"
          href="https://github.com/Renaissance-AI-Solutions/consistorium"
          external
          status="oss"
        />

        <div style={{ height: 'var(--space-16)' }} />

        {/* Launch / discovery — discovering tools */}
        <ChapterHead n="III" title="Launch · Discovery" />
        <article className="eco-card">
          <Status s="soon" />
          <div className="eco-card__typeplate eco-type--launch">
            <span className="eco-card__typeplate-word eco-display">DISCOVERY</span>
          </div>
          <div className="eco-card__body">
            <h3>Discovery Project</h3>
            <p className="eco-card__tagline">
              Discovery infrastructure for software built for other software.
            </p>
            <p className="eco-card__desc">
              Register products once. Make them discoverable to agents looking for
              capabilities.
            </p>
          </div>
        </article>

        <div style={{ height: 'var(--space-16)' }} />

        {/* Cursus — operating it */}
        <ChapterHead n="IV" title="Cursus" />
        <article className="eco-card">
          <Status s="soon" />
          <div className="eco-card__typeplate eco-type--cursus">
            <span className="eco-card__typeplate-word eco-display">CURSUS</span>
          </div>
          <div className="eco-card__body">
            <h3>CURSUS</h3>
            <p className="eco-card__tagline">Infrastructure for agentic organizations.</p>
            <p className="eco-card__desc">
              Tools for autonomous businesses and coordinated agent systems. The
              operating system for your agentic workforce.
            </p>
          </div>
        </article>

        {/* Studio card lives below in its own band */}
      </section>

      {/* ---------- STUDIO ---------- */}
      <section className="eco-studio" id="studio">
        <div className="eco-studio__inner">
          <div>
            <p className="eco-kicker" style={{ marginBottom: '1rem' }}>
              The Studio
            </p>
            <h2
              className="eco-display"
              style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', marginBottom: '1.5rem' }}
            >
              Renaissance AI Solutions
            </h2>
            <p>
              The studio also operates a live AI automation company:{' '}
              <strong>custom software</strong>, <strong>n8n automation</strong>,{' '}
              <strong>Voice AI</strong>, and <strong>HIPAA-ready local LLMs</strong>{' '}
              on Apple Silicon.
            </p>
            <p>
              Client work funds the research. The projects above are where it goes.
            </p>
            <div className="eco-cta-row">
              <Link to="/solutions" className="eco-btn eco-btn--solid">
                Explore Renaissance AI Solutions →
              </Link>
            </div>
          </div>
          <ul className="eco-factlist">
            <li><span className="k">Custom Software</span> Built end-to-end, from spec to production.</li>
            <li><span className="k">n8n Automation</span> Workflows that remove humans from the loop safely.</li>
            <li><span className="k">Voice AI</span> Agents that answer, qualify, and route calls.</li>
            <li><span className="k">Local LLMs</span> HIPAA-ready inference on Apple Silicon.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
