import React from "react";
import { Link } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LaunchIcon from '@mui/icons-material/Launch';
import SourceIcon from '@mui/icons-material/Source';
import WidgetsIcon from '@mui/icons-material/Widgets';
import { DOCS_URL } from './Main';
import '../assets/styles/Overview.scss';

function Overview() {
  return (
    <div className="overview-container" id="overview">
      <div className="overview-grid">
        <a className="overview-card" href={DOCS_URL} target="_blank" rel="noreferrer">
          <div className="overview-card-header">
            <WidgetsIcon />
            <h2>Toolkit</h2>
          </div>
          <p>
            The core library: data handling, filtering, feature engineering,
            prediction, evaluation, and real-time control.
          </p>
          <span className="overview-card-action">
            Documentation <LaunchIcon fontSize="small" />
          </span>
        </a>

        <Link className="overview-card" to="/datasets">
          <div className="overview-card-header">
            <SourceIcon />
            <h2>Datasets</h2>
          </div>
          <p>
            A module of the toolkit. 21 open-source EMG datasets with shared
            evaluation splits and a community leaderboard.
          </p>
          <span className="overview-card-action">
            Browse datasets <ArrowForwardIcon fontSize="small" />
          </span>
        </Link>
      </div>
    </div>
  );
}

export default Overview;
