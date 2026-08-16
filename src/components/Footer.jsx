import React from 'react';
import './Footer.css';
 
const Footer = () => {
  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        <div className="footer-logo">Swati.Dev</div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="footer-copyright">
        <p>© {new Date().getFullYear()} Swati Dubey. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
 
export default Footer;