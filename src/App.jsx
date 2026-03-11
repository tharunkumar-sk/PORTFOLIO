import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './sections/Home';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Certificates from './sections/Certificates';
import Achievements from './sections/Achievements';
import Resume from './sections/Resume';
import Contact from './sections/Contact';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 1700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 overflow-x-hidden">
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-cyan-400/30 via-purple-500/30 to-pink-500/30 blur-xl mb-6" />
              <h1 className="text-3xl md:text-5xl font-bold text-gradient">Tharun Kumar S K</h1>
              <p className="text-gray-400 mt-3">Crafting code with creativity</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      
      <main>
        <Home />
        <About />
        <Projects />
        <Skills />
        <Certificates />
        <Achievements />
        <Resume />
        <Contact />
      </main>

      <footer className="py-8 text-center text-gray-400 border-t border-gray-800">
        <p>&copy; 2026 Tharun Kumar S K. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;
