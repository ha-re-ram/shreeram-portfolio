import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { PersonalProjects } from './components/PersonalProjects';
import { ProfessionalWork } from './components/ProfessionalWork';
import { EducationAndCertifications } from './components/EducationAndCertifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-slate-100 selection:bg-emerald-400 selection:text-slate-950 font-sans">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Flow */}
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <PersonalProjects />
        <ProfessionalWork />
        <EducationAndCertifications />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
