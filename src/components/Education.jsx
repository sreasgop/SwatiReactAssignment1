import React from 'react';
import './Education.css';
 
const educationData = [
  {
    id: 1,
    degree: "Bachelor of Computer Applications (Hons)",
    institute: "Techno India University",
    year: "Present"
  },
  {
    id: 2,
    degree: "Higher Secondary Education",
    institute: "Local High School",
    year: "Graduated"
  }
];
 
const Education = () => {
  return (
    <section className="education-section" id="education">
      <h2 className="education-title">Education</h2>
      <div className="education-container">
        {educationData.map((item) => (
          <div key={item.id} className="education-card">
            <h3>{item.degree}</h3>
            <h4>{item.institute}</h4>
            <span className="year-badge">{item.year}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
 
export default Education;