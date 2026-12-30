import { type NoteId, reviewNotes } from '../content/review-notes.ts';

/** Numbered yellow tag that links to the matching question in the review list. */
export function NoteTag({ id }: { id: NoteId }) {
  const number = reviewNotes.findIndex((note) => note.id === id) + 1;
  return (
    <a
      className="note-tag"
      id={`at-${id}`}
      href={`#note-${id}`}
      aria-label={`Review note ${number}`}
    >
      {number}
    </a>
  );
}
