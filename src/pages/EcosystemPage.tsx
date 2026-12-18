import { Link } from 'react-router-dom';
import {
  ARCADE_CONTROLS_SUMMARY,
  ARCADE_INDEX_URL,
  GAMES,
  SOCIALS,
} from '../data/profile';
import { SocialIcon } from '../components/SocialIcons';
import { usePageMeta } from '../hooks/usePageMeta';
import './EcosystemPage.css';

type Status = 'live' | 'oss' | 'soon';

const statusChip: Record<Status, { label: string; cls: string }> = {
  live: { label: 'Live', cls: 'eco-status--live' },
  oss: { label: 'Open Source · Live', cls: 'eco-status--oss' },
  soon: { label: 'In Development', cls: 'eco-status--soon' },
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

const MORE_PROJECTS = [
  {
    name: 'Corpus Open & Corpus Hermes',
    tag: 'Open Source · MCP',
    blurb: 'Open legal MCP tools (listed on mcpservers.org) and Hermes agent integrations.',
  },
  {
    name: 'DeepInvestigate',
    tag: 'Open Source · Research',
    blurb: 'Structured multi-step investigation and source-backed evidence synthesis.',
  },
  {
    name: 'SentinelFOIA',
    tag: 'Private Repo',
    blurb: 'Automated public-records tracking, deadline management, and compliance workflows.',
  },
  {
    name: 'RenaissanceCRM',
    tag: 'Private Repo',
    blurb: 'Multi-tenant CRM with autonomous prospecting behind human approval gates and Vapi voice.',
  },
];

export function EcosystemPage() {
  usePageMeta(
    'The AI Renaissance — AI Automation, Workshops & Agentic Infrastructure',
    'AI automation for local businesses, hands-on AI classes and team workshops, and open infrastructure for the agentic economy by Tyler Eakes and Renaissance AI Solutions.'
  );

  return (
    <main id="main-content" tabIndex={-1} className="eco">
      {/* ---------- HERO ---------- */}
      <header className="eco-hero">
        <div className="eco-hero__copy">
          <p className="eco-kicker">The AI Renaissance · Renaissance AI Solutions</p>
          <h1 className="eco-display eco-hero__title">
            Building infrastructure for the <em>AI Renaissance</em>.
          </h1>
          <p className="eco-hero__lede">
            Practical AI automation and websites for local businesses, hands-on AI workshops for
            teams, and open tools for the emerging agentic economy.
          </p>
          <aside className="eco-hero__aside">
            <strong>Founded by Tyler Eakes.</strong> Nearly a decade of biotech LIMS &amp;
            cheminformatics engineering applied to real business workflows, local-first AI, and
            production multi-agent systems.
          </aside>
          <div className="eco-cta-row">
            <Link to="/solutions" className="eco-btn eco-btn--solid">
              Get AI working in your business →
            </Link>
            <Link to="/classes" className="eco-btn eco-btn--solid-muted">
              Book an AI class →
            </Link>
            <Link to="/about" className="eco-btn eco-btn--ghost">
              About &amp; projects →
            </Link>
          </div>
        </div>
        <figure className="eco-hero__lockup">
          <img
            src="/projects/the-ai-renaissance/lockup.png"
            alt="The AI Renaissance — Intelligence in service of civilization."
            width="1672"
            height="941"
          />
        </figure>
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
          desc="3.48M+ US provisions across 726 jurisdictions, formation workflows, and a hosted MCP server with metered API keys."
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
          desc="Persistent project context, structured handoffs, and coordination across repositories."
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
            <p className="eco-card__tagline">Governance infrastructure for agentic organizations.</p>
            <p className="eco-card__desc">
              Append-only delegation ledger, fail-closed spend and transition gates, review
              councils, and human approvals signed in the macOS Secure Enclave.
            </p>
          </div>
        </article>

        {/* More Projects Strip */}
        <div className="eco-more-projects">
          <div className="eco-more-projects__head">
            <div>
              <p className="eco-kicker">More Projects</p>
              <h3>Across the Studio &amp; Open Source</h3>
            </div>
            <Link to="/about#projects" className="eco-btn eco-btn--ghost">
              Explore all 8 projects →
            </Link>
          </div>

          <div className="eco-more-projects__grid">
            {MORE_PROJECTS.map((item) => (
              <Link key={item.name} to="/about#projects" className="eco-mini-card">
                <span className="eco-mini-card__tag">{item.tag}</span>
                <h4>{item.name}</h4>
                <p>{item.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- THE ARCADE ---------- */}
      <section className="eco-arcade" id="arcade" aria-labelledby="eco-arcade-heading">
        <div className="eco-arcade__inner">
          <div className="eco-arcade__head">
            <div>
              <p className="eco-kicker">Play In Browser</p>
              <h2 id="eco-arcade-heading" className="eco-display">
                The Arcade
              </h2>
              <p className="eco-arcade__sub">
                Three original browser games — free to play with no account.{' '}
                {ARCADE_CONTROLS_SUMMARY}
              </p>
            </div>
            <a href={ARCADE_INDEX_URL} className="eco-btn eco-btn--ghost">
              Open Arcade (/games) →
            </a>
          </div>

          <div className="eco-arcade__grid">
            {GAMES.map((game) => (
              <article key={game.slug} className="eco-game-card">
                <div className="eco-game-card__media">
                  <img src={game.image} alt={game.alt} loading="lazy" />
                </div>
                <div className="eco-game-card__body">
                  <span className="eco-game-card__genre">{game.genre}</span>
                  <h3>{game.title}</h3>
                  <p>{game.description}</p>
                  <div className="eco-game-card__foot">
                    <span className="eco-game-card__controls">{game.controlsNote}</span>
                    <a href={game.href} className="eco-btn eco-btn--solid eco-game-card__play">
                      Play →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CONNECT & CHANNEL ---------- */}
      <section className="eco-connect" aria-labelledby="eco-connect-heading">
        <div className="eco-connect__inner">
          <div className="eco-connect__head">
            <div>
              <p className="eco-kicker">Channel &amp; Profiles</p>
              <h2 id="eco-connect-heading" className="eco-display">
                Connect with The AI Renaissance
              </h2>
            </div>
            <Link to="/resume" className="eco-btn eco-btn--ghost">
              View Resume →
            </Link>
          </div>

          <div className="eco-connect__grid">
            {SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                className="eco-social-tile"
              >
                <span className="eco-social-tile__icon">
                  <SocialIcon id={social.id} size={18} />
                </span>
                <span className="eco-social-tile__copy">
                  <strong>{social.label}</strong>
                  <span>{social.handle}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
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
              The studio operates a live AI automation &amp; education company:{' '}
              <strong>custom software</strong>, <strong>n8n automation</strong>,{' '}
              <strong>Voice AI</strong>, <strong>HIPAA-ready local LLMs</strong> on Apple
              Silicon, and <strong>hands-on AI workshops</strong> for local businesses.
            </p>
            <p>
              Client work and local partnerships fund the research. The projects above are
              where it goes.
            </p>
            <div className="eco-cta-row">
              <Link to="/solutions" className="eco-btn eco-btn--solid">
                Explore Solutions →
              </Link>
              <Link to="/local" className="eco-btn eco-btn--ghost">
                Mississippi Local Business →
              </Link>
              <Link to="/classes" className="eco-btn eco-btn--ghost">
                AI Workshops →
              </Link>
            </div>
          </div>
          <ul className="eco-factlist">
            <li><span className="k">Custom Software</span> Built end-to-end, from spec to production.</li>
            <li><span className="k">n8n Automation</span> Workflows that remove humans from the loop safely.</li>
            <li><span className="k">Voice AI</span> Agents that answer, qualify, and route calls.</li>
            <li><span className="k">Local LLMs</span> HIPAA-ready inference on Apple Silicon.</li>
            <li><span className="k">AI Workshops</span> Practical classes for owners, clinics, and teams.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
