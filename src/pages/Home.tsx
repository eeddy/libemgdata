import React from "react";

import { Footer, Main, Navigation, Overview } from "../components";
import FadeIn from '../components/FadeIn';

function Home({ mode, modeChange }: { mode: string, modeChange: () => void }) {
  return (
    <div className={`main-container ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`}>
      <Navigation parentToChild={{ mode }} modeChange={modeChange} />
      <FadeIn transitionDuration={700}>
        <Main />
        <Overview />
      </FadeIn>
      <Footer />
    </div>
  );
}

export default Home;
