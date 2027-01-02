import { useEffect, useState } from 'react';
import { FaArrowRight, FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa';
import Avatar from './Avatar';
import { navLinks } from '../content/navigation';
import { profile } from '../content/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import type { ThemeChoice } from '../hooks/useTheme';

const sectionIds = [...navLinks.map((l) => l.id), 'contact'];

type Props = { theme: 'light' | 'dark'; onThemeChange: (choice: ThemeChoice) => void };

export default function Navbar({ theme, onThemeChange }: Props) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const other = theme === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <Avatar />
          {profile.name}
        </a>
        <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {l.name}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary" onClick={() => setOpen(false)}>
            Contact me <FaArrowRight aria-hidden="true" />
          </a>
        </nav>
        <button type="button" className="icon-btn" aria-label={`Switch to ${other} theme`} onClick={() => onThemeChange(other)}>
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>
        <button
          type="button"
          className="icon-btn nav-toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}
