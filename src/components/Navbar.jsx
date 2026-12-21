import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiDownload } from 'react-icons/hi';
import { useActionFeedback } from './ActionFeedback';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const { triggerDownload } = useActionFeedback();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-3"
    >
      <div className="no-scrollbar flex items-center gap-0.5 sm:gap-1.5 rounded-full bg-obsidian/85 backdrop-blur-xl border border-white/15 px-2 sm:px-4 py-1.5 sm:py-2 shadow-2xl max-w-full overflow-x-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`relative px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                isActive ? 'text-obsidian' : 'text-slate-300 hover:text-cyan-300'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}

        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => triggerDownload(PROFILE.resumeUrl, 'Tharunkumar_SK_Resume.pdf')}
          className="ml-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs md:text-sm font-semibold bg-white/10 hover:bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 transition-colors whitespace-nowrap"
        >
          <HiDownload className="text-sm" />
          <span className="hidden sm:inline">Resume</span>
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
