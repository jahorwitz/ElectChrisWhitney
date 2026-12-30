import { NoteTag } from '../components/NoteTag.tsx';
import { nav, site } from '../content/site.ts';

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer__name">
        {site.candidate} <span>for {site.office}</span>
      </p>
      <nav aria-label="Footer">
        <a href="#voting">Voting info</a>
        {nav.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
        <a href="#support">Donate</a>
        <a href={`mailto:${site.email}`}>Email the campaign</a>
      </nav>
      <p className="footer__disclaimer">
        Paid for and authorized by {site.committee}. <NoteTag id="disclaimer" />
      </p>
    </footer>
  );
}
