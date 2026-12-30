import { NoteTag } from '../components/NoteTag.tsx';
import { pillars } from '../content/campaign.ts';

export function Pillars() {
  return (
    <section className="pillars" id="priorities" aria-labelledby="pillars-title">
      <h2 id="pillars-title">
        Three pillars <NoteTag id="pillars" />
      </h2>
      <p className="lead">What Chris will stand on as your commissioner.</p>
      <div className="pillars__bridge">
        <ul>
          {pillars.map(({ name, text }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
