import { ProjectProfile } from '../components/ProjectProfile';
import {
  BUILDS_META,
  CANYON_PLAY_URL,
  CANYON_REPO_URL,
  CHANNEL_URL,
  CONTESTANTS,
  IN_THE_WORKSHOP,
  PREVIEWS,
  VIDEOS,
  type VideoItem,
} from '../data/builds';
import { OWNER } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';
import './EcosystemPage.css';
import './BuildsPage.css';

const DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

function VideoCard({ video }: { video: VideoItem }) {
  const href = `https://www.youtube.com/watch?v=${video.id}`;
  return (
    <article className="builds-video">
      <a className="builds-video__link" href={href} target="_blank" rel="noopener noreferrer">
        <span className="builds-video__media">
          <img src={video.thumb} alt="" width={640} height={360} loading="lazy" />
          <span className="builds-video__length">{video.length}</span>
        </span>
        <h3>{video.title}</h3>
      </a>
      <p className="builds-video__summary">{video.summary}</p>
      <p className="builds-video__facts">
        <time dateTime={video.published}>{DATE_FORMAT.format(new Date(video.published))}</time>
        {video.note && <strong>{video.note}</strong>}
        {video.extra && (
          <a
            href={video.extra.href}
            target={video.extra.href.startsWith('http') ? '_blank' : undefined}
            rel={video.extra.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            {video.extra.label}
          </a>
        )}
      </p>
    </article>
  );
}

export function BuildsPage() {
  usePageMeta(BUILDS_META.title, BUILDS_META.description);

  return (
    <main id="main-content" tabIndex={-1} className="eco builds">
      <header className="builds-hero">
        <h1 className="eco-display">AI models build the machines. Physics decides who wins.</h1>
        <p>
          On The AI Renaissance, {OWNER.name} gives rival AI models the same brief and the same parts.
          Each one designs a machine, and a simulation shows whether it works. Try one of the tests
          yourself, read its code, and see what is coming to the channel.
        </p>
      </header>

      {/* ---------- THE OPEN-SOURCE TEST ---------- */}
      <section className="builds-test" id="canyon-crossing" aria-labelledby="builds-test-heading">
        <a className="builds-test__screen" href={CANYON_PLAY_URL}>
          <img
            src="/media/builds/canyon-workshop.jpg"
            alt="Canyon Crossing in the browser: a robot on a winged cart waits at the edge of a red canyon, with the parts and their prices beside it."
            width={1200}
            height={834}
          />
        </a>
        <div className="builds-test__copy">
          <h2 id="builds-test-heading" className="eco-display">
            Canyon Crossing is open source
          </h2>
          <p>
            One robot, one canyon and $10,000 in parts. An AI gets a page of rules, a price list and
            the physics in plain numbers. It has no simulator, so it must work out on its own what
            to buy and what will happen. Then it sends one design, and the test flies it.
          </p>
          <ul>
            <li>Build your own machine and test it in the browser, with nothing to install.</li>
            <li>Read exactly what the AIs read, word for word.</li>
            <li>Run both rounds on any model with the included runner.</li>
          </ul>
          <div className="builds-actions">
            <a className="eco-btn eco-btn--solid" href={CANYON_PLAY_URL}>
              Play the test
            </a>
            <a
              className="eco-btn eco-btn--ghost"
              href={CANYON_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get the code on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* ---------- WHO COMPETES ---------- */}
      <section className="builds-models" aria-labelledby="builds-models-heading">
        <p id="builds-models-heading" className="builds-models__label">
          The five AIs in all of the coming films
        </p>
        <ul>
          {CONTESTANTS.map((c) => (
            <li key={c.model}>
              <strong>{c.model}</strong>
              <span>{c.maker}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- THE PROJECTS ---------- */}
      <section className="builds-section" id="projects" aria-labelledby="builds-projects-heading">
        <div className="builds-section__head">
          <h2 id="builds-projects-heading" className="eco-display">
            The engineering projects
          </h2>
          <p>
            Planes, cars, warehouses and river machines, all designed by AI models. Choose a small
            picture to see it large. If a film is not out yet, its result stays secret.
          </p>
        </div>
        {PREVIEWS.map((item) => (
          <ProjectProfile key={item.id} item={item} />
        ))}
      </section>

      <section className="builds-section" id="workshop" aria-labelledby="builds-workshop-heading">
        <div className="builds-section__head">
          <h2 id="builds-workshop-heading" className="eco-display">
            In the works
          </h2>
          <p>
            Five more contests without a film so far. The pictures show our own practice versions,
            not what the AIs designed.
          </p>
        </div>
        <div className="builds-workshop">
          {IN_THE_WORKSHOP.map((item) => (
            <article key={item.title}>
              <img
                src={`/media/builds/gallery/${item.picture}.jpg`}
                alt={item.alt}
                width={1280}
                height={720}
                loading="lazy"
              />
              <h3>{item.title}</h3>
              <p>{item.challenge}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- PUBLISHED ---------- */}
      <section className="builds-section" id="videos" aria-labelledby="builds-videos-heading">
        <div className="builds-section__head">
          <h2 id="builds-videos-heading" className="eco-display">
            On YouTube now
          </h2>
          <a
            className="eco-btn eco-btn--ghost"
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            See the whole channel
          </a>
        </div>
        <div className="builds-videos">
          {VIDEOS.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      {/* ---------- HOW IT IS DONE ---------- */}
      <section className="builds-section builds-honest" aria-labelledby="builds-how-heading">
        <div>
          <h2 id="builds-how-heading" className="eco-display">
            How the contests are run
          </h2>
          <ul>
            <li>
              <strong>Same start for everyone.</strong> Every AI gets the same brief and the
              same rules.
            </li>
            <li>
              <strong>Recorded, then filmed.</strong> The films replay what the simulation recorded.
            </li>
            <li>
              <strong>Open about who built what.</strong> Claude and GPT models wrote most of the
              games and made the films with {OWNER.name}. Other copies of them compete, and each
              film says so.
            </li>
            <li>
              <strong>One contest is not a ranking.</strong> An AI can do better or worse when it is
              asked again.
            </li>
          </ul>
        </div>
        <aside>
          <h2 className="eco-display">Have a new model?</h2>
          <p>
            If you work on an AI model and would like to see it compete, write to {OWNER.name}. It
            gets the same brief as every other player.
          </p>
          <a className="eco-btn eco-btn--solid" href={OWNER.emailHref}>
            Email {OWNER.name}
          </a>
        </aside>
      </section>
    </main>
  );
}
