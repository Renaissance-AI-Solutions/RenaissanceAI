export interface SocialLink {
  id: 'youtube' | 'x' | 'linkedin' | 'github-personal' | 'github-org' | 'email';
  label: string;
  shortLabel: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
  external: boolean;
}

export type ProjectStatus = 'live' | 'oss' | 'active' | 'private';

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus;
  statusLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  image?: string;
  imageAlt?: string;
  wordmark?: string;
  wordmarkAlt?: string;
  note?: string;
  links: ProjectLink[];
}

export interface GameItem {
  slug: string;
  title: string;
  genre: string;
  description: string;
  href: string;
  image: string;
  alt: string;
  controlsNote: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  credential: string;
  period: string;
}

export interface MediaCommunityItem {
  id: string;
  title: string;
  format: string;
  description: string;
  href: string;
  linkLabel: string;
  external: boolean;
  staticAsset?: boolean;
}

export const OWNER = {
  name: 'Tyler Eakes',
  title: 'Agentic Systems Engineer | AI Consultant & Systems Architect | Scientific Software Engineer',
  company: 'Renaissance AI Solutions',
  email: 'teakesdev@gmail.com',
  emailHref: 'mailto:teakesdev@gmail.com',
  siteUrl: 'https://renaissanceai.solutions',
  paxelReportUrl: 'https://paxel.ycombinator.com/results/cfvo8zsq',
  resumePdfUrl: '/resume/Tyler-Eakes-Resume.pdf',
  summary:
    'Agentic systems engineer and AI consultant building production multi-agent platforms, practical business automation, and privacy-conscious local/private LLM workflows. Leveraging a background in scientific and full-stack software engineering, I help teams and local businesses put AI to work safely through custom systems, advisory, and clear technical guidance.',
} as const;

export const SOCIALS: SocialLink[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    shortLabel: 'YouTube',
    handle: '@TheAIRenaissance',
    href: 'https://www.youtube.com/@TheAIRenaissance',
    external: true,
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    shortLabel: 'X',
    handle: '@AnAIRenaissance',
    href: 'https://x.com/AnAIRenaissance',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    shortLabel: 'LinkedIn',
    handle: 'in/tyler-eakes',
    href: 'https://www.linkedin.com/in/tyler-eakes/',
    external: true,
  },
  {
    id: 'github-personal',
    label: 'GitHub (Personal)',
    shortLabel: 'GitHub',
    handle: 'github.com/teakesdev',
    href: 'https://github.com/teakesdev',
    external: true,
  },
  {
    id: 'github-org',
    label: 'GitHub (Organization)',
    shortLabel: 'GitHub Org',
    handle: 'Renaissance-AI-Solutions',
    href: 'https://github.com/Renaissance-AI-Solutions',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    shortLabel: 'Email',
    handle: 'teakesdev@gmail.com',
    href: 'mailto:teakesdev@gmail.com',
    external: false,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'corpus',
    name: 'Corpus',
    category: 'Legal Infrastructure & MCP Platform',
    status: 'live',
    statusLabel: 'Live · Production',
    tagline: 'Legal infrastructure for AI agents.',
    description:
      'Production AI legal-research and company-formation platform with 3.48M+ provisions across 726 US jurisdictions, served to AI agents through a hosted MCP server with metered API keys and paid plans.',
    highlights: [
      '3.48M+ legal provisions indexed across 726 US jurisdictions',
      'Hosted MCP server with metered API keys and paid subscription plans',
      'Companion agent starter kit and Qwen International 2026 Track 4 winning Corpus Autopilot workflow',
    ],
    tech: ['MCP', 'PostgreSQL', 'pgvector', 'FastAPI', 'TypeScript', 'Stripe'],
    image: '/projects/corpus/phrase.png',
    imageAlt: 'CORPUS gold column-letter wordmark: The law, open. The work, done.',
    links: [
      { label: 'Live (corpuslaw.us)', href: 'https://corpuslaw.us', external: true },
      { label: 'Agent Kit (GitHub)', href: 'https://github.com/teakesdev/corpus-agent-kit', external: true },
    ],
  },
  {
    id: 'corpus-open',
    name: 'Corpus Open — Legal Kit',
    category: 'Open-Source Legal Toolkit & MCP',
    status: 'oss',
    statusLabel: 'Open Source · Apache-2.0',
    tagline: 'Open-source local-first legal tools for humans and AI agents.',
    description:
      'Plain-file, SQLite-backed legal toolkit with hashed tamper-evident sources, provenance-labeled facts, organized counsel packets, and MCP tools for AI agents. Local-first: never files, sends, or contacts anyone.',
    highlights: [
      'Hashed tamper-evident sources and provenance-labeled facts',
      'Structured matter organization and layered counsel packet generation',
      'Listed on mcpservers.org for open MCP discovery',
    ],
    tech: ['MCP', 'Python', 'SQLite', 'Apache-2.0', 'Local-First'],
    image: '/projects/corpus-open/legal-kit.png',
    imageAlt:
      'Corpus Open Legal Kit banner showing leather-bound legal volumes, hashed sources, labeled facts, counsel packets, and MCP tools.',
    note: 'Listed on mcpservers.org',
    links: [
      { label: 'GitHub (teakesdev/corpus-open)', href: 'https://github.com/teakesdev/corpus-open', external: true },
      { label: 'mcpservers.org', href: 'https://mcpservers.org/servers/teakesdev/corpus-open', external: true },
    ],
  },
  {
    id: 'corpus-open-hermes',
    name: 'Corpus Open for Hermes',
    category: 'Hermes Agent Plugin',
    status: 'oss',
    statusLabel: 'Open Source · Hermes',
    tagline: 'AI legal work backed by real sources — catches hallucinated citations locally.',
    description:
      'Hermes Agent plugin that checks AI-drafted court filings and research against real case law, statutes, and source records before anything is submitted. Keeps every document local on your machine.',
    highlights: [
      'Catches hallucinated case citations and misquoted records in AI-drafted filings',
      'Companion Corpus Hermes integration for Hermes agent workflows',
      'Local-first design: never files or sends on your behalf',
    ],
    tech: ['Hermes', 'MCP', 'Python', 'Citation Guard', 'Local-First'],
    image: '/projects/corpus-open/hermes.png',
    imageAlt: 'Corpus Open for Hermes banner reading AI legal work. Real sources.',
    links: [
      { label: 'Corpus Open (GitHub)', href: 'https://github.com/teakesdev/corpus-open', external: true },
      { label: 'Corpus Hermes (GitHub)', href: 'https://github.com/teakesdev/corpus-hermes', external: true },
    ],
  },
  {
    id: 'consistorium',
    name: 'Consistorium',
    category: 'Multi-Agent Coordination',
    status: 'oss',
    statusLabel: 'Open Source · npm',
    tagline: 'Continuity for multi-agent development.',
    description:
      'Persistent project context, structured handoffs, and coordination tooling so multiple AI coding agents stay aligned across sessions and branches.',
    highlights: [
      'Published on npm and open-sourced under Renaissance-AI-Solutions',
      'Tracks decisions, context, and cross-agent handoffs across repositories',
    ],
    tech: ['TypeScript', 'Node.js', 'CLI', 'npm'],
    image: '/projects/consistorium/graphic.png',
    imageAlt:
      'CONSISTORIUM title card: a round council table beneath a golden astrolabe emblem in a dark purple hall',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Renaissance-AI-Solutions/consistorium',
        external: true,
      },
      {
        label: 'npm package',
        href: 'https://www.npmjs.com/package/consistorium',
        external: true,
      },
    ],
  },
  {
    id: 'cursus',
    name: 'Cursus',
    category: 'Agent Governance & Secure Approvals',
    status: 'live',
    statusLabel: 'Live · cursus.build',
    tagline: 'Governance infrastructure for organizations that employ AI agents.',
    description:
      'An append-only delegation ledger, fail-closed spend and transition gates, work graphs authored by an orchestrating agent, review councils, and human approvals signed in the macOS Secure Enclave.',
    highlights: [
      "Submitted to the Colosseum Crypto World's Fair with a verifiable Solana devnet evidence pack",
      'Fail-closed spend and state-transition gates with hardware-backed human sign-off',
    ],
    tech: ['Python', 'TypeScript', 'Solana', 'macOS Secure Enclave', 'React'],
    image: '/projects/cursus/logo.png',
    imageAlt: 'Cursus marble-gold Roman aqueduct emblem inside a bronze medallion on dark marble.',
    wordmark: '/projects/cursus/wordmark.png',
    wordmarkAlt: 'Cursus bronze Roman-column wordmark',
    note: "Colosseum Crypto World's Fair submission",
    links: [
      { label: 'Live (cursus.build)', href: 'https://cursus.build', external: true },
    ],
  },
  {
    id: 'deepinvestigate',
    name: 'DeepInvestigate',
    category: 'Agentic Research',
    status: 'oss',
    statusLabel: 'Open Source',
    tagline: 'Structured multi-step investigation and evidence synthesis.',
    description:
      'Open-source research workflow toolkit designed for repeatable evidence gathering, verification, and source-backed reporting.',
    highlights: [
      'Open-source repository under Renaissance-AI-Solutions',
      'Structured multi-step verification rather than single-prompt guessing',
    ],
    tech: ['Python', 'LLMs', 'Search & Synthesis'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Renaissance-AI-Solutions/DeepInvestigate',
        external: true,
      },
    ],
  },
  {
    id: 'canyon-crossing',
    name: 'Canyon Crossing',
    category: 'Engineering Test for AI Models',
    status: 'oss',
    statusLabel: 'Open Source · MIT',
    tagline: 'One robot, one canyon, $10,000 in parts, two attempts.',
    description:
      'An engineering test that any AI model can take. It reads a page of rules and prices, works out the physics without a simulator, and sends one design for the test to fly. Playable in the browser.',
    highlights: [
      'Deterministic simulator: the same design always gives the same flight and score',
      'Playable offline in one HTML file, with a runner that puts real models through both rounds',
      'First contest played by Claude Opus 5.6, GPT-6.3 Astra, Gemini 4 Neon, Grok 4.7 and Qwen 4 Max',
    ],
    tech: ['JavaScript', 'Three.js', 'Python', 'Node.js'],
    image: '/media/builds/canyon-crossing.jpg',
    imageAlt: 'A robot on a winged cart with a ring-shaped fan flies past a waterfall in a red canyon.',
    links: [
      { label: 'Play the test', href: '/play/canyon-crossing/index.html', external: false },
      { label: 'GitHub', href: 'https://github.com/Renaissance-AI-Solutions/canyon-crossing', external: true },
    ],
  },
  {
    id: 'parkbench',
    name: 'ParkBench',
    category: 'Business Simulation for AI Models',
    status: 'oss',
    statusLabel: 'Open Source · MIT',
    tagline: 'Five AIs, $200 million each, twenty seasons of rival theme parks.',
    description:
      'A theme-park benchmark. Each AI writes its rides as code, sets prices, hires staff, borrows from the bank and competes for the same visitors. The park worth the most at the end wins.',
    highlights: [
      'Every ride is code written by the competing model',
      'Engine, contest runner and 3D viewer are public, with the parks from the first contest',
    ],
    tech: ['JavaScript', 'Three.js', 'Simulation'],
    image: '/media/builds/video-parkbench.jpg',
    imageAlt: 'Five robots, each with the emblem of an AI model, ride a roller coaster above a theme park.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Renaissance-AI-Solutions/parkbench', external: true },
      { label: 'Watch the film', href: 'https://www.youtube.com/watch?v=LT6Cq8C2dYo', external: true },
    ],
  },
  {
    id: 'sentinelfoia',
    name: 'SentinelFOIA',
    category: 'Civic & Public Records Automation',
    status: 'private',
    statusLabel: 'Private Repo',
    tagline: 'Automated FOIA tracking, drafting, and compliance workflow tooling.',
    description:
      'Purpose-built software for organizing public-records requests, statutory deadlines, agency correspondence, and document review.',
    highlights: [
      'Deadline tracking and structured request lifecycle management',
      'Built for precision and verifiable audit trails',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'React'],
    note: 'Private repository',
    links: [],
  },
  {
    id: 'renaissancecrm',
    name: 'RenaissanceCRM',
    category: 'Autonomous Prospecting & Client Ops',
    status: 'private',
    statusLabel: 'Private Repo · Internal',
    tagline: 'Multi-tenant CRM with autonomous prospecting behind human approval gates.',
    description:
      'A multi-tenant FastAPI and React CRM where prospecting agents research businesses, generate demo sites, and queue outreach behind human approval gates, paired with a Vapi voice agent and HMAC-verified webhooks.',
    highlights: [
      'Human-in-the-loop approval gates before any outbound message is sent',
      'Vapi voice agent integration and HMAC-verified webhook pipelines',
    ],
    tech: ['FastAPI', 'React', 'PostgreSQL', 'Vapi', 'HMAC Webhooks'],
    note: 'Private repository',
    links: [],
  },
  {
    id: 'ai-renaissance-channel',
    name: 'The AI Renaissance Channel',
    category: 'AI Contests & Agentic Video Pipeline',
    status: 'active',
    statusLabel: 'Active · YouTube',
    tagline: 'Rival AI models build machines, run businesses and play games against each other.',
    description:
      'YouTube channel where Claude, GPT, Gemini, Grok and Qwen take on the same engineering and strategy challenges, alongside local LLM tests and playable games. Produced on an agent-driven video pipeline with automated visual QA gates.',
    highlights: [
      'Contests in physics simulations, from walking creatures to planes, cars and rescue machines',
      '“Creatures That Learn to Walk” passed 40,000 views in its first three days',
      'Agent-driven video production with automated visual QA checks',
    ],
    tech: ['Blender', 'Three.js', 'MuJoCo', 'HyperFrames', 'FFmpeg', 'Visual QA Gates'],
    image: '/projects/the-ai-renaissance/lockup.png',
    imageAlt: 'The AI Renaissance official lockup: marble bust, classical arch, and gold wordmark reading Intelligence in service of civilization.',
    links: [
      { label: 'YouTube (@TheAIRenaissance)', href: 'https://www.youtube.com/@TheAIRenaissance', external: true },
      { label: 'Contests and previews', href: '/builds', external: false },
      { label: 'X (@AnAIRenaissance)', href: 'https://x.com/AnAIRenaissance', external: true },
    ],
  },
];

export const ARCADE_INDEX_URL = '/games/index.html';
export const ARCADE_CONTROLS_SUMMARY =
  'The Last Runner requires a keyboard; The Last Rehearsal and Mars Mayhem support touch in landscape.';

export const GAMES: GameItem[] = [
  {
    slug: 'the-last-rehearsal',
    title: 'The Last Rehearsal',
    genre: 'Boss rush',
    description:
      'Duel a marionette queen in a haunted opera house. Steal a power after every victory.',
    href: '/games/the-last-rehearsal/index.html',
    image: '/games/duelist.webp',
    alt: 'The Last Rehearsal key art showing a duelist on an opera stage',
    controlsNote: 'Keyboard or touch (landscape)',
  },
  {
    slug: 'mars-mayhem',
    title: 'Mars Mayhem',
    genre: 'Arcade shooter',
    description:
      'Outrun five Martians and finish the match with a rubber duck. Try a lap around Pocket Moon.',
    href: '/games/mars-mayhem/index.html',
    image: '/games/invasion.webp',
    alt: 'Mars Mayhem key art showing retro arcade action on Mars',
    controlsNote: 'Keyboard or touch (landscape)',
  },
  {
    slug: 'the-last-runner',
    title: 'The Last Runner',
    genre: 'Open-world adventure',
    description:
      "Follow a mountain trail into the Andes. Solve the lake's musical puzzle and fly above the valley.",
    href: '/games/the-last-runner/index.html',
    image: '/games/valley.webp',
    alt: 'The Last Runner key art showing an Andean mountain valley trail',
    controlsNote: 'Keyboard required',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'qwen',
    title: 'Qwen International 2026',
    subtitle: 'Track 4 Winner — Corpus Autopilot',
    detail: 'Recognized for autonomous legal-research and compliance execution built on Corpus.',
    href: 'https://corpuslaw.us',
    linkLabel: 'Visit Corpus',
  },
  {
    id: 'colosseum',
    title: "Colosseum Crypto World's Fair",
    subtitle: 'Cursus Submission',
    detail:
      'Submitted governance infrastructure for agentic organizations with a verifiable Solana devnet evidence pack.',
    href: 'https://cursus.build',
    linkLabel: 'Visit cursus.build',
  },
  {
    id: 'paxel',
    title: 'YC Paxel 2026 Report',
    subtitle: '1,285 sessions · 1,681 hours · 2,543 commits',
    detail:
      'Measured multi-agent engineering throughput directing up to 29 concurrent agent sessions in 2026.',
    href: 'https://paxel.ycombinator.com/results/cfvo8zsq',
    linkLabel: 'View Paxel report',
  },
  {
    id: 'hackathons',
    title: 'MIT Hacking Medicine · H0 Vercel × AWS · Hermes',
    subtitle: 'Hackathons & Ecosystem Builds',
    detail:
      'Built healthcare, cloud-agent, and Hermes-compatible developer tools across competitive builder events.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'renaissance',
    role: 'Founder & Principal Engineer',
    company: 'Renaissance AI Solutions',
    period: 'Oct 2022 – Present',
    bullets: [
      'Built and operate Corpus (corpuslaw.us), a production AI legal-research and company-formation platform: 3.48M+ provisions across 726 US jurisdictions, served to AI agents through a hosted MCP server with metered API keys and paid plans.',
      'Run a multi-agent engineering operation as the sole engineer: Claude Code, Codex, Devin and Hermes agents working in isolated git worktrees under spec-first plans, independent cross-model review, local CI gates and a machine-wide build lock; wrote the rules and tooling that keep the fleet from colliding. Up to 29 concurrent agent sessions; 1,285 sessions, 1,681 hours and 2,543 commits directing agents in 2026 (YC Paxel report).',
      "Designed Cursus (cursus.build), governance infrastructure for organizations that employ AI agents: an append-only delegation ledger, fail-closed spend and transition gates, work graphs authored by an orchestrating agent, review councils, and human approvals signed in the macOS Secure Enclave; submitted to the Colosseum Crypto World's Fair with a verifiable Solana devnet evidence pack.",
      'Designed, built and deployed a Clay → n8n → Instantly → GoHighLevel lead-generation pipeline for a regenerative-medicine client: 8,400+ businesses through a ~23-step enrichment and verification waterfall, more than doubling cold open rates (31% → 65%), plus an LLM reply agent that classifies intent, books timezone-aware meetings and logs every decision to a QC audit.',
      'Built RenaissanceCRM, a multi-tenant FastAPI/React CRM where autonomous prospecting agents research businesses, generate demo sites and queue outreach behind human approval gates, with a Vapi voice agent and HMAC-verified webhooks.',
      'Run The AI Renaissance YouTube channel on an agent-driven video pipeline with automated visual QA gates.',
    ],
  },
  {
    id: 'renegade',
    role: 'Senior Software Engineer',
    company: 'Renegade.bio',
    location: 'Berkeley, CA',
    period: 'Jun 2021 – Aug 2022',
    bullets: [
      'Sole engineer owning a legacy Laboratory Information Management System (LIMS) through rapid-scaling COVID and monkeypox testing; maintained, documented and redesigned the system.',
      'Partnered with lab scientists to build RT-qPCR workflows for raw result upload, analysis and interpretation, including an algorithmic engine that decides result outcomes and manages retesting.',
      'Integrated the LIMS with adjacent software, APIs and lab instrumentation; automated CDC test-result reporting by API, daily data backups and recurring data capture and analysis.',
    ],
  },
  {
    id: 'sangamo',
    role: 'Laboratory Data Manager (Bioinformatics)',
    company: 'Sangamo Therapeutics',
    location: 'Richmond, CA',
    period: 'May 2019 – May 2021',
    bullets: [
      'Led the company-wide Benchling ELN, Registry and Inventory rollout; training raised adoption 25–35%.',
      'Built Python automation on a custom Benchling API wrapper: filesystem-watchdog ingestion that detects instrument output files, parses results and uploads them to ELN entries linked to per-sample registry records; scheduled warehouse backups for disaster recovery.',
      'Implemented custom JavaScript interfaces, registry schemas and an inventory barcoding feature in Zebra Programming Language (ZPL).',
    ],
  },
  {
    id: 'scilligence',
    role: 'Software Developer (Cheminformatics)',
    company: 'Scilligence',
    location: 'Cambridge, MA',
    period: 'Feb 2018 – May 2019',
    bullets: [
      'Technical project owner for Registration, ELN and SDMS products, shipping features across the JavaScript client and C#/ASP.NET server.',
      'Developed graph-based cheminformatics algorithms, including MOL → HELM conversion for peptides and RNA by slicing molecular graphs into monomer subgraphs, plus workflows for DNA-encoded library screening and HIPAA-compliant data sharing.',
    ],
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Agentic',
    items: [
      'MCP servers',
      'Agent harnesses & context engineering',
      'Multi-agent orchestration',
      'Tool design',
      'Human-approval gates',
      'Evals & cross-model review',
      'Claude API / Agent SDK',
      'OpenAI',
      'Hermes',
    ],
  },
  {
    category: 'Automation',
    items: ['n8n', 'Clay', 'Instantly', 'GoHighLevel', 'Vapi', 'Playwright', 'Webhooks', 'Stripe', 'x402 / USDC'],
  },
  {
    category: 'Data & RAG',
    items: ['RAG / GraphRAG', 'pgvector & hybrid search', 'Embeddings', 'Neo4j', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'Languages & Frameworks',
    items: ['Python', 'TypeScript', 'SQL', 'FastAPI', 'Next.js / React', 'Node.js', 'C#'],
  },
  {
    category: 'Infra',
    items: ['Vercel', 'AWS (Aurora)', 'GCP', 'Docker', 'Local LLMs (MLX, Ollama, LM Studio)', 'CI/CD'],
  },
  {
    category: 'Science',
    items: ['Bio/cheminformatics', 'RDKit', 'LIMS / ELN (Benchling)', 'NumPy', 'Pandas'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'University of Mississippi',
    credential: 'Ph.D. program, Medicinal Chemistry (DNF)',
    period: '2013–2015',
  },
  {
    institution: 'Mississippi State University',
    credential: 'B.S. Chemistry',
    period: '2009–2013',
  },
];

export const MEDIA_AND_COMMUNITY: MediaCommunityItem[] = [
  {
    id: 'the-ai-renaissance',
    title: 'The AI Renaissance',
    format: 'YouTube Channel',
    description:
      'Practical AI explainers, demos, and real shipping builds produced on an agent-driven video pipeline with automated visual QA gates.',
    href: 'https://www.youtube.com/@TheAIRenaissance',
    linkLabel: 'Watch @TheAIRenaissance',
    external: true,
  },
  {
    id: 'the-arcade',
    title: 'The Arcade',
    format: 'Playable Browser Games',
    description:
      'Three original playable browser games — The Last Rehearsal, Mars Mayhem, and The Last Runner — built directly in the browser with no account required.',
    href: '/games/index.html',
    linkLabel: 'Open The Arcade',
    external: false,
    staticAsset: true,
  },
  {
    id: 'portfolio-oss',
    title: 'Portfolio & Open Source',
    format: 'Production & Open Tooling',
    description:
      'Full showcase across Corpus, Consistorium, Cursus, DeepInvestigate, and open-source MCP tooling.',
    href: '/about',
    linkLabel: 'Explore All Projects',
    external: false,
  },
];
