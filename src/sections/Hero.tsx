import { NoteTag } from '../components/NoteTag.tsx';
import { Viaduct } from '../components/Viaduct.tsx';
import { intro } from '../content/campaign.ts';
import { site } from '../content/site.ts';

export function Hero() {
  const [first, last] = site.candidate.split(' ');

  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <h1>
          <span className="hero__name">
            {first} <br />
            {last}
          </span>{' '}
          <span className="hero__office">for {site.office}</span>
        </h1>
        <p className="hero__intro">
          {intro} <NoteTag id="intro" />
        </p>
        <div className="hero__actions">
          <a className="button button--red" href="#petition">
            Sign the petition
          </a>
          <a className="button button--outline" href="#support">
            Support the campaign
          </a>
        </div>
      </div>

      <svg
        className="hero__scene"
        viewBox="0 0 1600 520"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <path
          className="ridge ridge--far"
          d="M0 172C140 118 250 96 392 128S640 196 790 150s268-96 420-62 262 74 390 30v402H0Z"
        />
        <path
          className="ridge ridge--mid"
          d="M0 250c120-22 214-84 356-82s232 92 388 92 236-88 388-96 296 76 468 40v316H0Z"
        />
        <path
          className="ridge ridge--near"
          d="M0 322c176 0 262-56 420-50s246 66 420 58 262-74 420-66 214 44 340 34v222H0Z"
        />
        <Viaduct x={-20} arches={23} span={71} top={248} bottom={520} />
        <path
          className="ridge ridge--ground"
          d="M0 432c150 4 262 38 420 48s268 10 420 0 262-36 400-48 252-10 360-6v94H0Z"
        />
      </svg>

      {/* Swap this block for <img className="hero__portrait" …> once the cut-out photo is ready. */}
      <div className="hero__portrait">
        <svg viewBox="0 0 400 480" aria-hidden="true">
          <path d="M200 40c-38 0-64 30-64 74 0 36 16 68 38 84v34c0 12-6 20-18 26l-84 36C34 310 12 340 8 392L2 480h396l-6-88c-4-52-26-82-64-98l-84-36c-12-6-18-14-18-26v-34c22-16 38-48 38-84 0-44-26-74-64-74Z" />
        </svg>
        <p>
          Chris’s photo goes here <NoteTag id="portrait" />
        </p>
      </div>
    </section>
  );
}
