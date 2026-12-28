import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import PhoneMock from './PhoneMock';
import { CLASS_PROFILE } from '../contact';

// Each step is taller than the last; the final one turns green.
const steps = [
  { h: 6, color: '#FFB30F' },
  { h: 12, color: '#FF9F0F', avatar: 'kemi' },
  { h: 19, color: '#FF8A12' },
  { h: 28, color: '#FF7416', avatar: 'emeka' },
  { h: 40, color: '#FB5A17' },
  { h: 54, color: '#F04416' },
  { h: 70, color: '#E6340F' },
  { h: 86, color: '#00A35C', avatar: 'ada' },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="steps" aria-hidden="true">
        {steps.map((s, i) => (
          <motion.div
            key={s.h}
            style={{ height: `${s.h}%`, background: s.color, transformOrigin: 'bottom' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {s.avatar && <img src={`/avatars/${s.avatar}.svg`} alt="" />}
          </motion.div>
        ))}
      </div>

      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hello">Hi, I'm Ijeoma Chidiebere, a fullstack developer.</p>
          <h1>I build apps that move people forward.</h1>
          <div className="latest">
            <img src="/work/classprofile-logo.webp" alt="Class Profile" width="600" height="337" />
            <p>
              My latest project is a social learning network where Nigerian students study
              for JAMB, WAEC, NECO and GCE together.
            </p>
          </div>
          <div className="actions">
            <a className="btn btn-ink" href={CLASS_PROFILE} target="_blank" rel="noopener noreferrer">
              Visit Class Profile <FaArrowRight aria-hidden="true" />
            </a>
            <a className="btn btn-white" href="#projects">See all projects</a>
          </div>
        </div>
        <motion.div
          className="hero-phone"
          initial={{ y: 80, rotate: 0 }}
          animate={{ y: 0, rotate: 4 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <PhoneMock />
        </motion.div>
      </div>
    </section>
  );
}
