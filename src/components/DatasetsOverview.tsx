import React from "react";
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/themes/prism-tomorrow.css';
import { DOCS_URL } from './Main';
import '../assets/styles/DatasetsOverview.scss';

const code = `from libemg.datasets import get_dataset_list

dataset = get_dataset_list()['3DC']()
odh = dataset.prepare_data()   # downloads, parses, and splits`;

function DatasetsOverview() {
  const highlightedCode = Prism.highlight(code, Prism.languages.python, 'python');

  return (
    <div className="datasets-overview" id="datasets">
      <h1>Datasets</h1>
      <div className="datasets-overview-body">
        <div className="datasets-overview-text">
          <p>
            The datasets module of the{' '}
            <a href={DOCS_URL} target="_blank" rel="noreferrer">LibEMG toolkit</a>.
            It provides 21 open-source EMG datasets behind one interface, each with a
            standardized split so results stay comparable across papers.
          </p>
          <p>
            Browse the <a href="#classification">classification</a> and{' '}
            <a href="#regression">regression</a> datasets below, or submit your own
            results to the <a href="#leaderboard">leaderboard</a>.
          </p>
        </div>
        <pre className="language-python datasets-overview-code">
          <code
            className="language-python"
            dangerouslySetInnerHTML={{ __html: highlightedCode }}
          />
        </pre>
      </div>
    </div>
  );
}

export default DatasetsOverview;
