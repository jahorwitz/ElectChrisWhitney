import { useState } from 'react';
import { reviewNotes } from '../content/review-notes.ts';

/** The review list at the bottom of a draft, plus the bar that shows or hides the tags. */
export function ReviewList() {
  const [hidden, setHidden] = useState(false);

  function toggle() {
    document.documentElement.toggleAttribute('data-notes-hidden', !hidden);
    setHidden(!hidden);
  }

  return (
    <>
      <section className="review" id="review" aria-labelledby="review-title">
        <h2 id="review-title">Chris, I need your help with these</h2>
        <p>
          Each number matches a yellow tag on the page. Reply with the number and your answer, such
          as “2: I’d say it this way…”. This list and the tags disappear before the site goes live.
        </p>
        <ol>
          {reviewNotes.map((note) => (
            <li key={note.id} id={`note-${note.id}`}>
              <h3>{note.title}</h3>
              <p>{note.ask}</p>
              <a href={`#at-${note.id}`}>
                See it on the page<span className="visually-hidden">: {note.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>
      <section className="draft-bar" aria-label="Draft tools">
        <a href="#review">Draft: {reviewNotes.length} notes for Chris</a>
        <button type="button" onClick={toggle}>
          {hidden ? 'Show tags' : 'Hide tags'}
        </button>
      </section>
    </>
  );
}
