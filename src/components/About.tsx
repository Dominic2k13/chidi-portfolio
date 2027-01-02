import { about } from '../content/about';

export default function About() {
  return (
    <section id="about" className="band">
      <div className="wrap split">
        <div className="about-text">
          <h2>{about.title}</h2>
          {about.paragraphs.map((p, i) => <p key={p} className={i === 0 ? 'lead' : undefined}>{p}</p>)}
        </div>
        <dl className="interests">
          {about.interests.map((i) => (
            <div key={i.title}>
              <dt>{i.title}</dt>
              <dd>{i.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
