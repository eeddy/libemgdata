import React from "react";
import ArticleIcon from '@mui/icons-material/Article';
import GitHubIcon from '@mui/icons-material/GitHub';
import { DOCS_URL } from './Main';
import '../assets/styles/Footer.scss'

function Footer() {
  return (
    <footer>
      <div>
        <a href="https://github.com/libemg" target="_blank" rel="noreferrer"><GitHubIcon/></a>
        <a href={DOCS_URL} target="_blank" rel="noreferrer"><ArticleIcon/></a>
      </div>
      <p>LibEMG, an open-source Python toolkit for EMG.</p>
    </footer>
  );
}

export default Footer;
