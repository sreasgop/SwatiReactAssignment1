import React from 'react';
import './ContactInformation.css';
 
const ContactInformation = () => {
  return (
    <section className="contact-section" id="contact">
      <h2>Contact Information</h2>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Email</h3>
          <p>swati231001102492@technoindiaeducation.com</p>
        </div>
        <div className="contact-card">
          <h3>Location</h3>
          <p>Kolkata, West Bengal, India</p>
        </div>
        <div className="contact-card">
          <h3>Profiles</h3>
          <p><a href="https://github.com/">GitHub</a> | <a href="https://linkedin.com/">LinkedIn</a></p>
        </div>
      </div>
    </section>
  );
};
 
export default ContactInformation;