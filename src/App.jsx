import React from 'react';
import Navbar from './component/Navbar.jsx';
import FirstSection from './component/FirstSection.jsx';
import WorkedWith from './component/WorkedWith.jsx';
import Projects from './component/Projects.jsx';
import Certificate from './component/Certificate.jsx';
import Contact from './component/Contact.jsx';

const PortfolioApp = () => {
  return (
    <div>
      <Navbar />

      <main className="flex flex-col">
        <FirstSection className="py-12" />
        <WorkedWith className="py-12" />
        <Projects className="py-12" />
        <Certificate className="py-12" />
        <Contact className="py-12" />
      </main>
    </div>
  );
};

export default PortfolioApp;
