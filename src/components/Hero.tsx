import { FaArrowRight } from 'react-icons/fa';
import { areas } from '../content/navigation';
import { profile } from '../content/profile';

export default function Hero() {
  const portrait = profile.portrait || profile.photo;

  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-text">
            <h1>I build, teach, explore and <span>grow.</span></h1>
            <p className="lead">{profile.intro}</p>
            <div className="actions">
              <a className="btn btn-primary" href="#projects">
                Explore my projects <FaArrowRight aria-hidden="true" />
              </a>
              <a className="btn btn-quiet" href="#about">More about me</a>
            </div>
          </div>
          <div className={profile.portrait ? 'portrait cutout' : 'portrait'}>
            <div className="portrait-disc">
              {portrait ? <img src={portrait} alt={profile.fullName} /> : <span aria-hidden="true">{profile.initials}</span>}
            </div>
            <ul className="roles">
              {profile.disciplines.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
        </div>
        <ul className="areas">
          {areas.map((a) => (
            <li key={a.id}>
              <a href={`#${a.id}`}>
                <span className="area-icon"><a.icon aria-hidden="true" /></span>
                <span><b>{a.title}</b>{a.text}</span>
                <FaArrowRight className="area-arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
