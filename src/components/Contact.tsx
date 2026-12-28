import { FaEnvelope, FaLinkedin, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { EMAIL, LINKEDIN, PHONE, PHONE_LABEL, WHATSAPP } from '../contact';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2>Let's build your next step.</h2>
        <p className="lead">I'm open to new opportunities and collaborations.</p>
        <a className="email" href={`mailto:${EMAIL}`}><FaEnvelope aria-hidden="true" />{EMAIL}</a>
        <div className="actions">
          <a className="btn btn-ink" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
          </a>
          <a className="btn btn-white" href={`tel:${PHONE}`}><FaPhone aria-hidden="true" /> {PHONE_LABEL}</a>
          {LINKEDIN && (
            <a className="btn btn-white" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          )}
        </div>
        <footer>© {new Date().getFullYear()} Ijeoma Chidiebere Dominic. All rights reserved.</footer>
      </div>
    </section>
  );
}
