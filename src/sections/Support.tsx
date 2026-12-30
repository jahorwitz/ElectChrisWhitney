import { CopyButton } from '../components/CopyButton.tsx';
import { NoteTag } from '../components/NoteTag.tsx';
import { Viaduct } from '../components/Viaduct.tsx';
import { mailto, site } from '../content/site.ts';

const addressLines = [site.committee, ...site.mailingAddress];

export function Support() {
  return (
    <section className="support" id="support" aria-labelledby="support-title">
      <h2 id="support-title">Support Chris the old-fashioned way</h2>

      <div className="support__give">
        <p className="lead">
          Make your check out to <strong>{site.committee}</strong> and drop it in the mail.
        </p>
        <div className="envelope">
          <svg className="envelope__stamp" viewBox="0 0 120 144" aria-hidden="true">
            <rect className="stamp__sky" width="120" height="144" />
            <path className="stamp__ridge" d="M0 70c30-22 50-20 72-6s34 8 48-2v82H0Z" />
            <Viaduct x={-14} arches={4} span={36} top={76} bottom={144} />
            <path className="stamp__ground" d="M0 122c40 12 80 10 120-4v26H0Z" />
          </svg>
          <address>
            {addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </div>
        <CopyButton text={addressLines.join('\n')} label="Copy the address" />
      </div>

      <div className="support__details">
        <h3>
          What to include <NoteTag id="donation-rules" />
        </h3>
        <p>
          State law asks us to keep a record of who gives. Please send your full name and mailing
          address, plus your occupation and employer if you give more than $250.
        </p>
        <p>
          Please use a personal check. Pennsylvania doesn’t allow corporations or unions to give to
          candidates.
        </p>
        <h3>Have time to give instead?</h3>
        <p>
          Put up a sign, make calls or bring a dish to an event. Tell us what you enjoy and we’ll
          find a spot for you.
        </p>
        <a
          className="button button--white"
          href={mailto(
            'I’d like to volunteer',
            'Hi Chris,\n\nI’d like to help. Here’s how to reach me:\n',
          )}
        >
          Email us to volunteer
        </a>
      </div>
    </section>
  );
}
