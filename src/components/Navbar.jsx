import React from 'react';
import './Navbar.css';
 
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Swati.Dev</div>
      <div className="navbar-links">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};
 
export default Navbar;