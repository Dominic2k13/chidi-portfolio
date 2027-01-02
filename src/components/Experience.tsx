import { experience, skills } from '../content/experience';

export default function Experience() {
  return (
    <section id="experience" className="band tint">
      <div className="wrap">
        <h2>Who I've built for</h2>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.organisation}>
              <div>
                <h3>{e.organisation}</h3>
                {(e.position || e.period) && <p className="meta">{[e.position, e.period].filter(Boolean).join(', ')}</p>}
              </div>
              <p>{e.summary}</p>
            </li>
          ))}
        </ol>
        <div className="tools">
          <h3>What I work with</h3>
          <dl>
            {skills.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
