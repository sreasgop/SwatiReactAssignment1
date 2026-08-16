import React from 'react';
import Navbar from './components/Navbar';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Skills from './components/Skills';
import ContactInformation from './components/ContactInformation';
import Footer from './components/Footer';
import './App.css';


function App() {
  return (
    <div className="app">
      <Navbar />
      <AboutMe />
      <Education />
      <Skills />
      <ContactInformation />
      <Footer />
    </div>
  );
}

export default App
