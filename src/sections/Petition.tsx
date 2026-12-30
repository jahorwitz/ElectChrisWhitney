import { NoteTag } from '../components/NoteTag.tsx';
import { petitionEvents } from '../content/campaign.ts';
import { mailto } from '../content/site.ts';

const ordinals = ['First', 'Second', 'Third'];

export function Petition() {
  return (
    <section className="petition" id="petition" aria-labelledby="petition-title">
      <div className="petition__copy">
        <h2 id="petition-title">Help put Chris on the ballot</h2>
        <p className="lead">
          Before the May primary, Chris needs signatures from her neighbors. You can sign from
          February 16 to March 9.
        </p>
        <p>
          <strong>Who can sign:</strong> registered Republicans who live in Susquehanna County.
        </p>
        <a
          className="button button--red"
          href={mailto(
            'I’d like to sign the petition',
            'Hi Chris,\n\nI’d like to sign your petition. I live in: ',
          )}
        >
          Ask where you can sign
        </a>
      </div>

      <div className="petition__events">
        <h3>
          Come sign in person <NoteTag id="petition-events" />
        </h3>
        <ol>
          {petitionEvents.map(({ when, where }, i) => (
            <li key={ordinals[i]}>
              <span className="petition__when">{when ?? 'Date coming soon'}</span>
              <span>{where ?? `${ordinals[i]} signing event, place to be announced`}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
