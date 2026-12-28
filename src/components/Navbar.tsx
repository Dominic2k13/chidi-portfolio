import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const links = [
  { name: 'Class Profile', href: '#class-profile' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="#top" className="brand">
          <img src="/favicon.svg" alt="" width="36" height="36" />
          Chidiebere
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
        <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.name}
            </a>
          ))}
          <a href="#contact" className="btn btn-ink" onClick={() => setOpen(false)}>
            Contact me
          </a>
        </nav>
      </div>
    </header>
  );
}
