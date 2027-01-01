import { Link } from 'react-router-dom';
import {
  ARCADE_CONTROLS_SUMMARY,
  ARCADE_INDEX_URL,
  GAMES,
  OWNER,
  PROJECTS,
  SOCIALS,
} from '../data/profile';
import { CANYON_PLAY_URL, PREVIEWS } from '../data/builds';
import { PreviewCard } from '../components/PreviewCard';
import { SocialIcon } from '../components/SocialIcons';
import { usePageMeta } from '../hooks/usePageMeta';
import './EcosystemPage.css';

type Status = 'live' | 'oss' | 'private';

const statusChip: Record<Status, { label: string; cls: string }> = {
  live: { label: 'Live · Production', cls: 'eco-status--live' },
  oss: { label: 'Open Source · Live', cls: 'eco-status--oss' },
  private: { label: 'Private Repo · Hackathon', cls: 'eco-status--soon' },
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
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {inner}
        </a>
      ) : (
        <Link className="card-link-wrap" to={props.href}>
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
      <h3>{title}</h3>
      <span className="eco-chapter-num" aria-hidden="true">
        {n}
      </span>
    </div>
  );
}

const PROOF_METRICS = [
  {
    value: '3.48M+',
    label: 'US legal provisions indexed (Corpus)',
  },
  {
    value: '726',
    label: 'Jurisdictions covered',
  },
  {
    value: '2,543',
    label: 'Agent-directed commits in 2026 (YC Paxel report)',
  },
  {
    value: 'Track 4 Winner',
    label: 'Qwen International Hackathon 2026',
  },
];

const LOCAL_SOLUTIONS = [
  {
    title: 'Websites & Local Presence',
    tag: 'Mississippi Small Business',
    desc: 'Custom mobile-first sites built before you pay a dime, paired with Google Business Profile setup and review capture.',
    to: '/local',
    cta: 'See local business offer →',
  },
  {
    title: 'n8n Workflow Automation',
    tag: 'Lead Gen & Operations',
    desc: 'Multi-step enrichment, intake, CRM routing, and AI reply agents with human approval gates and audit logging.',
    to: '/solutions',
    cta: 'Explore automation →',
  },
  {
    title: 'Voice AI Receptionists',
    tag: '24/7 Call Handling',
    desc: 'Natural voice agents that answer missed or after-hours calls, qualify inquiries, book appointments, and sync to your CRM.',
    to: '/solutions',
    cta: 'See voice AI →',
  },
  {
    title: 'HIPAA-Ready Local LLMs',
    tag: 'Private Apple Silicon Inference',
    desc: 'On-premises AI on dedicated Apple Silicon hardware — keeping patient records, client files, and proprietary data off public clouds.',
    to: '/solutions',
    cta: 'Explore local LLMs →',
  },
];

const MORE_PROJECTS: Array<{
  name: string;
  tag: string;
  blurb: string;
  href?: string;
}> = [
  {
    name: 'DeepInvestigate',
    tag: 'Open Source · Research',
    blurb: 'Structured multi-step investigation and source-backed evidence synthesis.',
    href: 'https://github.com/Renaissance-AI-Solutions/DeepInvestigate',
  },
  {
    name: 'SentinelFOIA',
    tag: 'Private Repo',
    blurb: 'Automated public-records tracking, statutory deadline management, and compliance workflows.',
  },
  {
    name: 'RenaissanceCRM',
    tag: 'Private Repo · Internal',
    blurb: 'Multi-tenant CRM with autonomous prospecting behind human approval gates and Vapi voice.',
  },
];

export function EcosystemPage() {
  usePageMeta(
    'The AI Renaissance — AI Automation, Local LLMs & Agentic Infrastructure',
    'AI automation for local businesses, custom software, HIPAA-ready local LLMs, and open infrastructure for the agentic economy by Tyler Eakes and Renaissance AI Solutions.'
  );

  return (
    <main id="main-content" tabIndex={-1} className="eco">
      {/* ---------- EDITORIAL HERO ---------- */}
      <header className="eco-hero">
        <p className="eco-kicker">The AI Renaissance · Renaissance AI Solutions</p>
        <h1 className="eco-display eco-hero__title">
          Practical AI for local business.{' '}
          <em>Open infrastructure</em> for the agentic economy.
        </h1>
        <p className="eco-hero__lede">
          Custom websites, n8n workflow automation, Voice AI receptionists, and HIPAA-ready
          local LLMs — engineered alongside production legal MCP servers and multi-agent
          coordination tooling.
        </p>
        <aside className="eco-hero__aside">
          <strong>Founded by {OWNER.name}.</strong> Nearly a decade of biotech LIMS &amp;
          cheminformatics engineering applied to real business operations, private local-first
          AI, and production multi-agent systems.
        </aside>
        <div className="eco-cta-row">
          <Link to="/solutions" className="eco-btn eco-btn--solid">
            AI Solutions for Local Business →
          </Link>
          <Link to="/about" className="eco-btn eco-btn--solid-muted">
            About &amp; Projects →
          </Link>
          <Link to="/resume" className="eco-btn eco-btn--ghost">
            View Resume
          </Link>
        </div>
      </header>

      {/* ---------- PROOF / CREDENTIALS BAR ---------- */}
      <section className="eco-proof" aria-label="Verified engineering proof points">
        <div className="eco-proof__inner">
          {PROOF_METRICS.map((item) => (
            <div key={item.label} className="eco-proof__item">
              <strong className="eco-display">{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FOR LOCAL BUSINESSES ---------- */}
      <section className="eco-studio" id="studio" aria-labelledby="eco-local-heading">
        <div className="eco-studio__inner">
          <div className="eco-studio__head">
            <div>
              <p className="eco-kicker">Renaissance AI Solutions</p>
              <h2 id="eco-local-heading" className="eco-display">
                For Local Businesses
              </h2>
              <p className="eco-studio__sub">
                Work directly with the engineer building your systems — from free custom
                websites in Mississippi to automated lead pipelines and private on-premises
                LLMs.
              </p>
            </div>
            <div className="eco-cta-row eco-cta-row--compact">
              <Link to="/solutions" className="eco-btn eco-btn--solid">
                Explore Solutions →
              </Link>
              <Link to="/pricing" className="eco-btn eco-btn--solid-muted">
                View Pricing
              </Link>
              <Link to="/solutions#funnel" className="eco-btn eco-btn--ghost">
                Request a Free Audit
              </Link>
            </div>
          </div>

          <div className="eco-solutions-grid">
            {LOCAL_SOLUTIONS.map((sol) => (
              <Link key={sol.title} to={sol.to} className="eco-solution-card">
                <span className="eco-solution-card__tag">{sol.tag}</span>
                <h3>{sol.title}</h3>
                <p>{sol.desc}</p>
                <span className="eco-solution-card__cta">{sol.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ENGINEERING CONTESTS ---------- */}
      <section className="eco-projects" id="builds" aria-labelledby="eco-builds-heading">
        <div className="eco-projects__intro">
          <div>
            <p className="eco-kicker">New on the channel</p>
            <h2 id="eco-builds-heading" className="eco-display">
              AI Models Build. Physics Decides.
            </h2>
            <p className="eco-studio__sub">
              Claude, GPT, Gemini, Grok and Qwen design machines for the same challenge, and a
              simulation shows whose works. Look at the planes, the cars and the warehouses they
              built, or play the open-source canyon test yourself.
            </p>
          </div>
          <div className="eco-cta-row eco-cta-row--compact">
            <a href={CANYON_PLAY_URL} className="eco-btn eco-btn--solid">
              Play Canyon Crossing →
            </a>
            <Link to="/builds" className="eco-btn eco-btn--ghost">
              See All Builds →
            </Link>
          </div>
        </div>
        <div className="eco-builds-grid">
          {PREVIEWS.slice(0, 3).map((item) => (
            <PreviewCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* ---------- FEATURED PROJECTS ---------- */}
      <section className="eco-projects" id="projects" aria-labelledby="eco-projects-heading">
        <div className="eco-projects__intro">
          <div>
            <p className="eco-kicker">Production &amp; Open Source</p>
            <h2 id="eco-projects-heading" className="eco-display">
              Featured Projects
            </h2>
          </div>
          <Link to="/about#projects" className="eco-btn eco-btn--ghost">
            Explore all {PROJECTS.length} projects →
          </Link>
        </div>

        <ChapterHead n="I" title="Corpus" />
        <ImageCard
          num="corpus"
          name="CORPUS"
          tagline="Legal infrastructure for AI agents."
          desc="3.48M+ US provisions across 726 jurisdictions, formation workflows, and a hosted MCP server with metered API keys and paid plans."
          img="/projects/corpus/phrase.png"
          alt="CORPUS gold column-letter wordmark: The law, open. The work, done."
          href="https://corpuslaw.us"
          external
          status="live"
        />

        <div className="eco-chapter-spacer" />

        <ChapterHead n="II" title="Consistorium" />
        <ImageCard
          num="consistorium"
          name="CONSISTORIUM"
          tagline="Continuity for multi-agent development."
          desc="Persistent project context, structured handoffs, and coordination across repositories — published on npm and open-sourced under Renaissance-AI-Solutions."
          img="/projects/consistorium/graphic.png"
          alt="CONSISTORIUM title card: a round council table beneath a golden astrolabe emblem in a dark purple hall"
          href="https://github.com/Renaissance-AI-Solutions/consistorium"
          external
          status="oss"
        />

        <div className="eco-chapter-spacer" />

        <ChapterHead n="III" title="Corpus Open" />
        <div className="eco-showcase-grid">
          <article className="eco-showcase-card" id="project-corpus-open">
            <div className="eco-showcase-card__media eco-showcase-card__media--legal-kit">
              <img
                src="/projects/corpus-open/legal-kit.png"
                alt="Corpus Open Legal Kit banner showing leather-bound legal volumes, hashed sources, labeled facts, counsel packets, and MCP tools."
                loading="lazy"
              />
            </div>
            <div className="eco-showcase-card__body">
              <div className="eco-showcase-card__top">
                <span className="eco-mini-card__tag">Open-Source Legal Toolkit &amp; MCP</span>
                <span className="eco-inline-status eco-status--oss">Open Source · Apache-2.0</span>
              </div>
              <h3 className="eco-display">Corpus Open — Legal Kit</h3>
              <p className="eco-showcase-card__tagline">
                Open-source local-first legal tools for humans and AI agents.
              </p>
              <p className="eco-showcase-card__desc">
                Plain-file, SQLite-backed legal toolkit with hashed tamper-evident sources,
                provenance-labeled facts, organized counsel packets, and MCP tools for AI agents.
                Local-first: never files, sends, or contacts anyone.
              </p>
              <div className="eco-showcase-card__actions">
                <a
                  href="https://github.com/teakesdev/corpus-open"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eco-btn eco-btn--solid-muted eco-btn--sm"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://mcpservers.org/servers/teakesdev/corpus-open"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eco-btn eco-btn--ghost eco-btn--sm"
                >
                  mcpservers.org ↗
                </a>
              </div>
            </div>
          </article>

          <article className="eco-showcase-card" id="project-corpus-open-hermes">
            <div className="eco-showcase-card__media eco-showcase-card__media--hermes">
              <img
                src="/projects/corpus-open/hermes.png"
                alt="Corpus Open for Hermes banner reading AI legal work. Real sources."
                loading="lazy"
              />
            </div>
            <div className="eco-showcase-card__body">
              <div className="eco-showcase-card__top">
                <span className="eco-mini-card__tag">Hermes Agent Plugin</span>
                <span className="eco-inline-status eco-status--oss">Open Source · Hermes</span>
              </div>
              <h3 className="eco-display">Corpus Open for Hermes</h3>
              <p className="eco-showcase-card__tagline">
                AI legal work backed by real sources — catches hallucinated citations locally.
              </p>
              <p className="eco-showcase-card__desc">
                Hermes Agent plugin that checks AI-drafted court filings and research against real
                case law, statutes, and source records before anything is submitted. Keeps every
                document local on your machine.
              </p>
              <div className="eco-showcase-card__actions">
                <a
                  href="https://github.com/teakesdev/corpus-open"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eco-btn eco-btn--solid-muted eco-btn--sm"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://github.com/teakesdev/corpus-hermes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eco-btn eco-btn--ghost eco-btn--sm"
                >
                  Corpus Hermes ↗
                </a>
              </div>
            </div>
          </article>
        </div>

        <div className="eco-chapter-spacer" />

        <ChapterHead n="IV" title="Cursus" />
        <article className="eco-cursus-card" id="project-cursus">
          <div className="eco-cursus-card__emblem">
            <img
              src="/projects/cursus/logo.png"
              alt="Cursus marble-gold Roman aqueduct emblem inside a bronze medallion on dark marble."
              loading="lazy"
            />
          </div>
          <div className="eco-cursus-card__content">
            <div className="eco-cursus-card__top">
              <span className="eco-mini-card__tag">Colosseum Crypto World&apos;s Fair</span>
              <span className="eco-inline-status eco-status--live">Live · cursus.build</span>
            </div>
            <h3 className="sr-only">Cursus</h3>
            <div className="eco-cursus-card__wordmark">
              <img
                src="/projects/cursus/wordmark.png"
                alt="Cursus bronze Roman-column wordmark"
                loading="lazy"
              />
            </div>
            <p className="eco-cursus-card__tagline">
              Governance infrastructure for organizations that employ AI agents.
            </p>
            <p className="eco-cursus-card__desc">
              Append-only delegation ledger, fail-closed spend and state-transition gates, work
              graphs authored by an orchestrating agent, review councils, and human approvals
              signed in the macOS Secure Enclave. Submitted to the Colosseum Crypto World&apos;s
              Fair with a verifiable Solana devnet evidence pack.
            </p>
            <div className="eco-compact-card__tags" aria-label="Cursus technologies">
              <span>Python</span>
              <span>TypeScript</span>
              <span>Solana</span>
              <span>macOS Secure Enclave</span>
              <span>React</span>
            </div>
            <div className="eco-cursus-card__foot">
              <a
                href="https://cursus.build"
                target="_blank"
                rel="noopener noreferrer"
                className="eco-btn eco-btn--solid"
              >
                Visit cursus.build ↗
              </a>
              <Link to="/about#projects" className="eco-compact-card__link">
                View architecture details →
              </Link>
            </div>
          </div>
        </article>

        {/* Compact 3-column More Projects strip */}
        <section className="eco-more-strip" aria-labelledby="eco-more-heading">
          <div className="eco-more-strip__head">
            <div>
              <span className="eco-mini-card__tag">Across the Studio</span>
              <h3 id="eco-more-heading" className="eco-display">
                More Projects
              </h3>
            </div>
            <Link to="/about#projects" className="eco-compact-card__link">
              Explore all {PROJECTS.length} projects →
            </Link>
          </div>
          <div className="eco-more-grid">
            {MORE_PROJECTS.map((item) => (
              <article key={item.name} className="eco-more-item">
                <div className="eco-more-list__head">
                  <strong>{item.name}</strong>
                  <span>{item.tag}</span>
                </div>
                <p>{item.blurb}</p>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eco-more-item__link"
                  >
                    GitHub ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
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

      {/* ---------- CONNECT & FOLLOW ---------- */}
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
    </main>
  );
}
