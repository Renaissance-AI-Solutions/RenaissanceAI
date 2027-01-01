import { useEffect, useRef, useState } from 'react';
import type { PreviewItem } from '../data/builds';
import './PreviewCard.css';

/* Plays a silent clip while it is on screen. The reader can pause it, and
   nothing plays by itself for people who ask for less motion. */
export function PreviewClip({ item }: { item: PreviewItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByReader = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByReader.current) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.55 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausedByReader.current = false;
      video.play().catch(() => undefined);
    } else {
      pausedByReader.current = true;
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        className="preview-card__picture"
        src={item.clip}
        poster={item.poster}
        aria-label={item.posterAlt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="preview-card__toggle"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} the ${item.title} preview`}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          {playing ? (
            <path fill="currentColor" d="M3 2h4v12H3zM9 2h4v12H9z" />
          ) : (
            <path fill="currentColor" d="M4 2l10 6-10 6z" />
          )}
        </svg>
      </button>
    </>
  );
}

export function PreviewCard({ item }: { item: PreviewItem }) {
  return (
    <article className="preview-card">
      <div className="preview-card__media">
        {item.clip ? (
          <PreviewClip item={item} />
        ) : (
          <img
            className="preview-card__picture"
            src={item.poster}
            alt={item.posterAlt}
            loading="lazy"
          />
        )}
      </div>
      <div className="preview-card__body">
        <div className="preview-card__top">
          <h3>{item.title}</h3>
          <span className="preview-card__status">{item.status}</span>
        </div>
        <p className="preview-card__challenge">{item.challenge}</p>
        <p className="preview-card__detail">{item.detail}</p>
        {item.watch && (
          <a className="preview-card__watch" href={item.watch} target="_blank" rel="noopener noreferrer">
            Watch on YouTube
          </a>
        )}
      </div>
    </article>
  );
}
