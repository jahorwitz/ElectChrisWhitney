import { NoteTag } from '../components/NoteTag.tsx';
import { businesses } from '../content/campaign.ts';
import { site } from '../content/site.ts';

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <h2 id="about-title">Her family and her work are here</h2>

      <div className="about__story">
        <p className="lead">
          Chris Whitney raised her family in Susquehanna County. Together, they built businesses and
          created jobs here.
        </p>
        <p className="placeholder">
          Chris’s story goes here, in her own words: where she lives, the work she has done, and why
          she wants to be a commissioner. <NoteTag id="bio" />
        </p>
        {site.linkedIn ? (
          <a className="button button--outline" href={site.linkedIn}>
            See Chris’s background on LinkedIn
          </a>
        ) : (
          <p className="placeholder">
            LinkedIn button goes here <NoteTag id="linkedin" />
          </p>
        )}
      </div>

      <div className="about__photo placeholder">
        <p>
          Family photo goes here <NoteTag id="family-photo" />
        </p>
      </div>

      <div className="about__businesses">
        <h3>
          Businesses the Whitney family built <NoteTag id="businesses" />
        </h3>
        <ul>
          {businesses.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
