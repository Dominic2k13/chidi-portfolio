import { fitness, milestones } from '../content/fitness';

export default function Fitness() {
  return (
    <section id="fitness" className="band">
      <div className="wrap">
        <div className="statement">
          <h2>{fitness.title}</h2>
          <p className="lead">{fitness.lead}</p>
        </div>
        {milestones.length > 0 && (
          <div className="projects">
            {milestones.map((m) => (
              <article key={m.title} className="card">
                {m.image && <div className="shot center"><img src={m.image} alt={m.imageAlt ?? ''} loading="lazy" /></div>}
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
