import React, { useEffect } from "react";

import {
  ClassificationDatasets,
  DatasetsOverview,
  Example,
  Footer,
  Leaderboard,
  Navigation,
  RegressionDatasets,
} from "../components";
import FadeIn from '../components/FadeIn';

const navItems = [
  ['Classification', 'classification'],
  ['Regression', 'regression'],
  ['Examples', 'examples'],
  ['Leaderboard', 'leaderboard'],
];

function Datasets({ mode, modeChange }: { mode: string, modeChange: () => void }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  return (
    <div className={`main-container ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`}>
      <Navigation parentToChild={{ mode }} modeChange={modeChange} navItems={navItems} />
      <FadeIn transitionDuration={700}>
        <div className="page-content">
          <DatasetsOverview />
          <ClassificationDatasets />
          <RegressionDatasets />
          <Example language="python" />
          <br />
          <Leaderboard mode={mode} />
        </div>
      </FadeIn>
      <Footer />
    </div>
  );
}

export default Datasets;
