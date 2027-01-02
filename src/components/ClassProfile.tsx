import { FaArrowRight } from 'react-icons/fa';
import PhoneMock from './PhoneMock';
import { classProfile as cp } from '../content/projects';

/** The featured project, shown above the project grid. */
export default function ClassProfile() {
  return (
    <article className="featured">
      <div className="featured-top">
        <div className="featured-text">
          <h3>{cp.title}</h3>
          <p className="lead">{cp.description}</p>
          <a className="btn btn-primary" href={cp.live} target="_blank" rel="noopener noreferrer">
            Visit Class Profile <FaArrowRight aria-hidden="true" />
          </a>
          <dl className="stack">
            {cp.stack.map((s) => (
              <div key={s.part}>
                <dt>{s.part}</dt>
                <dd>{s.tech}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="featured-phone"><PhoneMock /></div>
      </div>
      <ul className="features">
        {cp.features.map((f) => (
          <li key={f.title}>
            <h4>{f.title}</h4>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
