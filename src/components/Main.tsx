import React from "react";
import { Link } from 'react-router-dom';
import GitHubIcon from '@mui/icons-material/GitHub';
import DescriptionIcon from '@mui/icons-material/Description';
// Import a more specific icon for documentation
import ArticleIcon from '@mui/icons-material/Article'; // Or BookIcon, or LaunchIcon
import '../assets/styles/Main.scss';

export const DOCS_URL = 'https://libemg.github.io/libemg/';

function Main() {
  const links = (className: string) => (
    <div className={className}>
      <a href="https://github.com/libemg" target="_blank" rel="noreferrer">
        <GitHubIcon/>
        <span>Code</span>
      </a>
      <a href="https://ieeexplore.ieee.org/document/10214558" target="_blank" rel="noreferrer">
        <DescriptionIcon/>
        <span>Paper</span>
      </a>
      <a href={DOCS_URL} target="_blank" rel="noreferrer" className="doc-link">
        <ArticleIcon/>
        <span>Docs</span>
      </a>
    </div>
  );

  return (
    <div className="container">
      <div className="about-section">
        <div className="content">
          {links("social_icons")}
          <h1>LibEMG</h1>
          <p className="tagline">An Open-Source Python Toolkit for EMG</p>
          <div className="hero_actions">
            <a
              className="hero_button primary"
              href={DOCS_URL}
              target="_blank"
              rel="noreferrer"
            >
              Documentation
            </a>
            <Link className="hero_button secondary" to="/datasets">
              Datasets
            </Link>
          </div>
          {links("mobile_social_icons")}
        </div>
      </div>
    </div>
  );
}

export default Main;
