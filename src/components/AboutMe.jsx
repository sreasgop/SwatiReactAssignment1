import React from 'react';
import './AboutMe.css';
 
const AboutMe = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-content">
        <h1>Hi, I'm Swati Dubey</h1>
        <h2>Full Stack Developer & Linux Enthusiast</h2>
        <p>I build responsive and dynamic web applications using modern web technologies.
        Experienced with C, C++, Java, Python, SQL, and React.</p>
        <div className="action-buttons">
          <button className="btn-primary">Download Resume</button>
          <button className="btn-secondary">Contact Me</button>
        </div>
      </div>
      <div className="about-image">
        <img src="/profile.jpeg" alt="Swati Dubey" />
      </div>
    </section>
  );
};
 
export default AboutMe;