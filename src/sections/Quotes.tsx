import { NoteTag } from '../components/NoteTag.tsx';

export function Quotes() {
  return (
    <section className="quotes" aria-labelledby="quotes-title">
      <h2 id="quotes-title">
        From people who have worked with Chris <NoteTag id="quotes" />
      </h2>
      {/* Real recommendations only, word for word and with permission. Use this markup for each. */}
      <figure className="placeholder">
        <blockquote>
          The strongest line from one of Chris’s LinkedIn recommendations goes here.
        </blockquote>
        <figcaption>Name, and how they know Chris</figcaption>
      </figure>
      <figure className="placeholder">
        <blockquote>A second recommendation goes here.</blockquote>
        <figcaption>Name, and how they know Chris</figcaption>
      </figure>
    </section>
  );
}
