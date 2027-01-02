import { FaEnvelope, FaLinkedin, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { EMAIL, LINKEDIN, PHONE, PHONE_LABEL, WHATSAPP } from '../content/contact';
import { profile } from '../content/profile';
import type { ThemeChoice } from '../hooks/useTheme';

const themes: ThemeChoice[] = ['light', 'dark', 'system'];

type Props = { choice: ThemeChoice; onThemeChange: (choice: ThemeChoice) => void };

export default function Contact({ choice, onThemeChange }: Props) {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Let's talk.</h2>
        <p className="lead">I'm open to new opportunities and collaborations.</p>
        <a className="email" href={`mailto:${EMAIL}`}><FaEnvelope aria-hidden="true" />{EMAIL}</a>
        <div className="actions">
          <a className="btn btn-primary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
          </a>
          <a className="btn btn-quiet" href={`tel:${PHONE}`}><FaPhone aria-hidden="true" /> {PHONE_LABEL}</a>
          {LINKEDIN && (
            <a className="btn btn-quiet" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          )}
        </div>
        <div className="foot">
          <p>© {new Date().getFullYear()} {profile.fullName}</p>
          <div className="filters" role="group" aria-label="Theme">
            {themes.map((t) => (
              <button key={t} type="button" aria-pressed={choice === t} onClick={() => onThemeChange(t)}>
                {t[0].toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
