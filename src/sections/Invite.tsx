import { NoteTag } from '../components/NoteTag.tsx';
import { mailto, site } from '../content/site.ts';

export function Invite() {
  return (
    <section className="invite" id="invite" aria-labelledby="invite-title">
      <h2 id="invite-title">
        Invite Chris to your next get-together <NoteTag id="invite" />
      </h2>
      <div>
        <p className="lead">
          Township meeting, church supper, fire company breakfast or a few neighbors around a
          kitchen table: if people are gathering, Chris would like to come and listen.
        </p>
        <a
          className="button button--red"
          href={mailto(
            'An invitation for Chris',
            'Hi Chris,\n\nWe’d like you to join us.\n\nWhat it is:\nDate and time:\nPlace:\nA phone number to reach me:\n',
          )}
        >
          Email an invitation
        </a>
        <p className="invite__address">
          Or write to <a href={`mailto:${site.email}`}>{site.email}</a> <NoteTag id="email" />
        </p>
      </div>
    </section>
  );
}
