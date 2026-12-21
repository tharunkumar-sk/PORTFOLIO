import React from 'react';
import { ActionFeedbackProvider } from './components/ActionFeedback';
import Navbar from './components/Navbar';
import WaveDivider from './components/WaveDivider';
import Home from './sections/Home';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import { PROFILE } from './data/portfolioData';

function App() {
  return (
    <ActionFeedbackProvider>
      <div className="min-h-screen bg-obsidian text-slate-100 overflow-x-hidden">
        <Navbar />

        <main>
          <Home />
          <WaveDivider from="#050814" to="#f8fafc" />
          <About />
          <WaveDivider from="#f8fafc" to="#050814" flip />
          <Projects />
          <WaveDivider from="#050814" to="#0b1024" />
          <Skills />
          <WaveDivider from="#0b1024" to="#f8fafc" flip />
          <Certificates />
          <WaveDivider from="#f8fafc" to="#050814" />
          <Contact />
        </main>

        <footer className="py-8 text-center text-xs md:text-sm text-slate-400 bg-obsidian border-t border-white/10">
          <p>
            &copy; 2026 {PROFILE.name}. Built with Three.js, GSAP &amp; Tailwind CSS.
          </p>
        </footer>
      </div>
    </ActionFeedbackProvider>
  );
}

export default App;
