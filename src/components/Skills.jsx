import React from 'react';
import './Skills.css';
 
const skillsData = [
  "C", "C++", "Java", "Python", "SQL",
  "React", "JavaScript", "HTML5", "CSS3", "Git", "Linux"
];
 
const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <h2>Skills</h2>
      <div className="skills-container">
        {skillsData.map((skill, index) => (
          <span key={index} className="skill-badge">{skill}</span>
        ))}
      </div>
    </section>
  );
};
 
export default Skills;