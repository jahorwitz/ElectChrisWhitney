import { useState } from 'react';
import { nav, site } from '../content/site.ts';

const links = [
  { href: '#voting', label: 'Voting info', className: 'header__voting' },
  ...nav.map((link) => ({ ...link, className: undefined })),
  { href: '#support', label: 'Donate', className: 'header__donate' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <a className="header__name" href="#top">
        {site.committee}
      </a>
      <button
        type="button"
        className="header__toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" className="header__nav" data-open={open || undefined} aria-label="Main">
        {links.map(({ href, label, className }) => (
          <a key={href} href={href} className={className} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
