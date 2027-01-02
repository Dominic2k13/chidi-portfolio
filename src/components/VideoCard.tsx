import { useState } from 'react';
import { FaPlay } from 'react-icons/fa';
import type { Video } from '../types';

/** Loads the player only once someone presses play. */
export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const autoplay = `${video.src}${video.src.includes('?') ? '&' : '?'}autoplay=1`;

  return (
    <article className="card">
      <div className="shot video">
        {!playing ? (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`}>
            <img src={video.thumbnail} alt="" loading="lazy" />
            <span><FaPlay aria-hidden="true" /></span>
          </button>
        ) : video.kind === 'file' ? (
          <video src={video.src} controls autoPlay playsInline />
        ) : (
          <iframe
            src={autoplay}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>
      <h3>{video.title}</h3>
      <p>{video.description}</p>
      <p className="meta">{video.subject}</p>
    </article>
  );
}
