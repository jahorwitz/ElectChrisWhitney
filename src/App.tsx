import { ReviewList } from './components/ReviewList.tsx';
import { reviewNotes } from './content/review-notes.ts';
import { About } from './sections/About.tsx';
import { Footer } from './sections/Footer.tsx';
import { Header } from './sections/Header.tsx';
import { Hero } from './sections/Hero.tsx';
import { Invite } from './sections/Invite.tsx';
import { Petition } from './sections/Petition.tsx';
import { Pillars } from './sections/Pillars.tsx';
import { Quotes } from './sections/Quotes.tsx';
import { Support } from './sections/Support.tsx';
import { VotingGuide } from './sections/VotingGuide.tsx';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="page">
        <Header />
        <main id="main">
          <Hero />
          <VotingGuide />
          <div className="sections">
            <About />
            <Pillars />
            <Quotes />
            <Petition />
            <Invite />
            <Support />
          </div>
        </main>
      </div>
      <Footer />
      {reviewNotes.length > 0 && <ReviewList />}
    </>
  );
}
