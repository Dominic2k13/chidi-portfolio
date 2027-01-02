import VideoCard from './VideoCard';
import { teaching, videos } from '../content/teaching';

export default function Teaching() {
  return (
    <section id="teaching" className="band tint">
      <div className="wrap">
        <div className="split">
          <h2>{teaching.title}</h2>
          <div>
            <p className="lead">{teaching.lead}</p>
            <p>{teaching.text}</p>
            {videos.length === 0 && <p className="note">{teaching.empty}</p>}
          </div>
        </div>
        {videos.length > 0 && (
          <div className="projects">
            {videos.map((v) => <VideoCard key={v.src} video={v} />)}
          </div>
        )}
      </div>
    </section>
  );
}
