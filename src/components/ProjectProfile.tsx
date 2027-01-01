import { useState } from 'react';
import type { PreviewItem } from '../data/builds';
import { PreviewClip } from './PreviewCard';
import './ProjectProfile.css';

const picture = (file: string, small = false) =>
  `/media/builds/gallery/${file}${small ? '-small' : ''}.jpg`;

/* One contest: a large picture or clip, the smaller pictures that replace it, and the rules. */
export function ProjectProfile({ item }: { item: PreviewItem }) {
  const [shown, setShown] = useState<string | null>(null);
  const current = item.gallery.find((entry) => entry.file === shown);
  const headingId = `profile-${item.id}`;

  return (
    <article className="profile" id={item.id} aria-labelledby={headingId}>
      <div className="profile__gallery">
        <div className="profile__stage">
          {current ? (
            <img className="preview-card__picture" src={picture(current.file)} alt={current.caption} />
          ) : (
            <PreviewClip item={item} />
          )}
        </div>
        <p className="profile__caption" aria-live="polite">
          {current ? current.caption : 'Preview clip, without sound'}
        </p>
        <div className="profile__thumbs" role="group" aria-label={`Pictures of ${item.title}`}>
          <button type="button" aria-pressed={!current} onClick={() => setShown(null)}>
            <img src={item.poster} alt="Preview clip" width={320} height={180} loading="lazy" />
          </button>
          {item.gallery.map((entry) => (
            <button
              key={entry.file}
              type="button"
              aria-pressed={entry.file === shown}
              onClick={() => setShown(entry.file)}
            >
              <img
                src={picture(entry.file, true)}
                alt={entry.caption}
                width={320}
                height={180}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="profile__copy">
        <p className="profile__status">{item.status}</p>
        <h3 id={headingId}>{item.title}</h3>
        <p className="profile__challenge">{item.challenge}</p>
        <p className="profile__detail">{item.detail}</p>
        <dl>
          {item.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.text}</dd>
            </div>
          ))}
        </dl>
        {item.watch && (
          <a
            className="eco-btn eco-btn--solid"
            href={item.watch}
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch on YouTube
          </a>
        )}
      </div>
    </article>
  );
}
