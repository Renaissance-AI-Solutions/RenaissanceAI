import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { OWNER, TEACHING_ITEMS } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';
import './ClassesPage.css';

interface CurriculumTopic {
  num: string;
  title: string;
  description: string;
}

const CURRICULUM: CurriculumTopic[] = [
  {
    num: '01',
    title: 'ChatGPT & Claude for daily work',
    description:
      'Where each tool shines for drafting, summarizing documents, analyzing spreadsheets, and cutting routine admin hours without sacrificing your voice.',
  },
  {
    num: '02',
    title: 'Prompting that actually produces usable output',
    description:
      'A repeatable structure for context, constraints, examples, and verification so your team stops getting generic AI fluff.',
  },
  {
    num: '03',
    title: 'Workflow automation with n8n & Zapier',
    description:
      'How to connect forms, email, calendars, and CRMs into reliable automations with human review steps where judgment matters.',
  },
  {
    num: '04',
    title: 'Local & private LLMs and data privacy',
    description:
      'What should never go into a public chatbot, how commercial retention settings work, and when on-premises local models make sense (including HIPAA-ready considerations).',
  },
  {
    num: '05',
    title: 'AI for marketing, content & customer service',
    description:
      'Practical ways to speed up proposals, social updates, FAQ responses, and lead follow-up without sounding automated.',
  },
  {
    num: '06',
    title: 'Evaluating AI tools, vendors & real ROI',
    description:
      'How to tell the difference between a real operational upgrade and expensive shelfware before your business signs a software contract.',
  },
];

const AUDIENCES = [
  {
    title: 'Local business owners',
    detail:
      'Owners and managers who want clear, practical ways to save hours each week across admin, quotes, scheduling, and customer communication.',
  },
  {
    title: 'Clinics & service practices',
    detail:
      'Medical, dental, legal, and financial offices that need staff fluency alongside strict boundaries around client and patient privacy.',
  },
  {
    title: 'Chambers of commerce & business groups',
    detail:
      'Interactive 90-minute briefings and half-day member workshops tailored to local main-street businesses and regional employers.',
  },
  {
    title: 'Operations & marketing teams',
    detail:
      'Departments ready to standardize prompting, document workflows, and build repeatable automations they can maintain internally.',
  },
];

type SubmitStatus = 'idle' | 'submitting' | 'done' | 'error';

export function ClassesPage() {
  usePageMeta(
    'AI for Business Workshops & Team Training — Renaissance AI Solutions',
    'Hands-on AI workshops, executive briefings, and private team training for local businesses, clinics, and organizations led by engineer Tyler Eakes.'
  );

  const formHeadingId = useId();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('local_business');
  const [formatPref, setFormatPref] = useState('Half-day workshop');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !company.trim()) return;
    setStatus('submitting');

    const combinedNotes = [
      formatPref ? `Requested format: ${formatPref}` : '',
      notes.trim(),
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      const res = await fetch('/api/lead-intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: firstName.trim(),
          last_name: lastName.trim() || undefined,
          email: email.trim(),
          phone: phone.trim() || undefined,
          company: company.trim(),
          interest: 'ai_workshop',
          industry,
          notes: combinedNotes || undefined,
          form_variant: 'classes',
        }),
      });
      setStatus(res.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <main id="main-content" tabIndex={-1} className="classes-page">
      {/* Hero */}
      <section className="classes-hero">
        <div className="container">
          <span className="badge">Practical AI Education · Mississippi &amp; Remote</span>
          <h1 className="classes-hero__title">
            AI for Business{' '}
            <span className="gradient-text">Workshops &amp; Team Training</span>
          </h1>
          <p className="classes-hero__sub">
            Clear, hands-on training taught by a working software engineer — not a slide-deck
            guru. Your team leaves knowing how to use AI safely, spot the hype, and apply it
            to real work the same afternoon.
          </p>
          <div className="classes-hero__actions">
            <a href="#inquire" className="btn btn-primary btn-lg">
              Request a Workshop or Team Class →
            </a>
            <Link to="/about" className="btn btn-ghost btn-lg">
              Meet Tyler &amp; See Builds
            </Link>
          </div>
        </div>
      </section>

      {/* Three Workshop Formats */}
      <section className="classes-formats" aria-labelledby="formats-heading">
        <div className="container">
          <div className="classes-head">
            <span className="badge">Workshop Formats</span>
            <h2 id="formats-heading">Three Ways to Bring AI Training to Your Group</h2>
            <p>
              Every session is adapted to your audience’s technical comfort level and actual
              day-to-day tools.
            </p>
          </div>

          <div className="classes-formats__grid">
            {TEACHING_ITEMS.map((item) => (
              <article key={item.id} className="classes-format-card glass">
                <span className="classes-format-card__tag">{item.format}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="classes-format-card__footer">
                  <span className="classes-format-card__quote">
                    Custom quote · Contact to schedule
                  </span>
                  <a href="#inquire" className="classes-format-card__link">
                    Inquire →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Curriculum */}
      <section className="classes-curriculum" aria-labelledby="curriculum-heading">
        <div className="container">
          <div className="classes-head">
            <span className="badge">Sample Curriculum</span>
            <h2 id="curriculum-heading">What Attendees Actually Learn</h2>
            <p>
              Modules can be combined for a 90-minute briefing, a half-day working session, or
              a multi-part private company training.
            </p>
          </div>

          <div className="classes-curriculum__grid">
            {CURRICULUM.map((topic) => (
              <article key={topic.num} className="classes-topic-card glass">
                <span className="classes-topic-card__num">{topic.num}</span>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="classes-audience" aria-labelledby="audience-heading">
        <div className="container">
          <div className="classes-head">
            <span className="badge">Built For Real Operators</span>
            <h2 id="audience-heading">Who These Classes Are Designed For</h2>
          </div>

          <div className="classes-audience__grid">
            {AUDIENCES.map((aud) => (
              <article key={aud.title} className="classes-audience-card glass">
                <h3>{aud.title}</h3>
                <p>{aud.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn from Tyler */}
      <section className="classes-proof" aria-labelledby="proof-heading">
        <div className="container">
          <div className="classes-proof__box glass">
            <div className="classes-proof__copy">
              <span className="badge">Why Learn From Tyler</span>
              <h2 id="proof-heading">Taught by an Engineer Who Builds Production AI Systems</h2>
              <p>
                Before founding {OWNER.company}, {OWNER.name} spent years building regulated
                biotech LIMS, Benchling ELN rollouts (raising team adoption 25–35% through
                hands-on training), and cheminformatics software — and now ships production
                MCP servers, local LLM workflows, and client automation every day.
              </p>
              <div className="classes-proof__stats">
                <div>
                  <strong>3.48M+</strong>
                  <span>Legal provisions served via Corpus MCP</span>
                </div>
                <div>
                  <strong>25–35%</strong>
                  <span>Adoption lift leading biotech team training</span>
                </div>
                <div>
                  <strong>1,681 hrs</strong>
                  <span>Directing coding agents in 2026 (YC Paxel)</span>
                </div>
              </div>
            </div>
            <div className="classes-proof__links">
              <Link to="/about" className="btn btn-ghost">
                Read Story &amp; Projects →
              </Link>
              <Link to="/resume" className="btn btn-ghost">
                View Full Resume →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="classes-inquire" id="inquire" aria-labelledby={formHeadingId}>
        <div className="container">
          <div className="classes-inquire__wrap glass">
            <div className="classes-head classes-head--left">
              <span className="badge">Schedule or Request Info</span>
              <h2 id={formHeadingId}>Inquire About an AI Class or Workshop</h2>
              <p>
                Tell us a little about your organization, group size, and what you want your
                team to walk away able to do. We reply within one business day.
              </p>
            </div>

            {status === 'done' ? (
              <div className="classes-form__done" role="status">
                <h3>Inquiry Received</h3>
                <p>
                  Thank you — we received your workshop request and will reach out within one
                  business day with format options and scheduling availability.
                </p>
              </div>
            ) : (
              <form
                className="classes-form"
                onSubmit={handleSubmit}
                aria-labelledby={formHeadingId}
              >
                <div className="classes-form__row">
                  <div className="classes-form__field">
                    <label htmlFor="classes-first-name">
                      First name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="classes-first-name"
                      name="first_name"
                      type="text"
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="classes-form__field">
                    <label htmlFor="classes-last-name">Last name</label>
                    <input
                      id="classes-last-name"
                      name="last_name"
                      type="text"
                      autoComplete="family-name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="classes-form__row">
                  <div className="classes-form__field">
                    <label htmlFor="classes-email">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="classes-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="classes-form__field">
                    <label htmlFor="classes-phone">Phone (optional)</label>
                    <input
                      id="classes-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="classes-form__row">
                  <div className="classes-form__field">
                    <label htmlFor="classes-company">
                      Business or organization <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="classes-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      required
                    />
                  </div>
                  <div className="classes-form__field">
                    <label htmlFor="classes-industry">Industry / group type</label>
                    <select
                      id="classes-industry"
                      name="industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                    >
                      <option value="local_business">Local / Small Business</option>
                      <option value="chamber_association">Chamber / Business Association</option>
                      <option value="medical">Medical / Clinic / Healthcare</option>
                      <option value="legal">Legal / Accounting / Professional Services</option>
                      <option value="real_estate">Real Estate / Construction</option>
                      <option value="biotech">Biotech / Lab / Research</option>
                      <option value="other">Other Organization</option>
                    </select>
                  </div>
                </div>

                <div className="classes-form__field">
                  <label htmlFor="classes-format">Preferred format</label>
                  <select
                    id="classes-format"
                    name="format_preference"
                    value={formatPref}
                    onChange={(e) => setFormatPref(e.target.value)}
                  >
                    <option value="Intro Session (90 minutes)">Intro Session (90 minutes)</option>
                    <option value="Hands-On Half-Day Workshop">Hands-On Half-Day Workshop</option>
                    <option value="Private Team Training">Private Team Training</option>
                    <option value="Not sure yet — recommend one">
                      Not sure yet — recommend one
                    </option>
                  </select>
                </div>

                <div className="classes-form__field">
                  <label htmlFor="classes-notes">
                    Group size, goals, or topics you want covered
                  </label>
                  <textarea
                    id="classes-notes"
                    name="notes"
                    rows={4}
                    placeholder="e.g., 15 staff members at our clinic, interested in practical prompting, scheduling automation, and privacy guardrails..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="classes-form__actions">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? 'Sending inquiry…' : 'Send Workshop Inquiry'}
                  </button>
                  <span className="classes-form__direct">
                    Or email directly:{' '}
                    <a href={OWNER.emailHref}>{OWNER.email}</a>
                  </span>
                </div>

                {status === 'error' && (
                  <p className="classes-form__error" role="alert">
                    We couldn&apos;t submit that automatically right now. Please email{' '}
                    <a href={OWNER.emailHref}>{OWNER.email}</a> directly and we&apos;ll reply
                    promptly.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
