import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { HiDownload } from 'react-icons/hi';
import NeuralCore3D from '../components/NeuralCore3D';
import Tilt3DCard from '../components/Tilt3DCard';
import { useActionFeedback } from '../components/ActionFeedback';
import { PROFILE } from '../data/portfolioData';

const Home = () => {
  const heroRef = useRef(null);
  const { triggerDownload, triggerRedirect } = useActionFeedback();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE.roles[roleIndex];
    const speed = isDeleting ? 42 : 78;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else if (displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen bg-obsidian bg-grid-dark pt-28 pb-16 flex items-center overflow-hidden"
    >
      {/* Ambient Cyan & Violet Glow */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-violet-600/20 blur-[130px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column - Identity & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="hero-stagger inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-cyan-400/25 text-cyan-300 text-xs md:text-sm font-mono mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>{PROFILE.badge}</span>
            </div>

            <h1 className="hero-stagger font-heading text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05] mb-4">
              <span className="text-white">Tharunkumar </span>
              <span className="text-gradient">SK</span>
            </h1>

            <div className="hero-stagger h-12 md:h-14 flex items-center justify-center lg:justify-start mb-6">
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-slate-200">
                <span className="text-cyan-300">{displayText}</span>
                <span className="inline-block w-0.5 h-7 md:h-9 bg-violet-400 ml-1 align-middle animate-pulse" />
              </h2>
            </div>

            <p className="hero-stagger text-slate-300 text-base md:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              {PROFILE.bio}
            </p>

            {/* Primary Pill CTAs */}
            <div className="hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-obsidian bg-gradient-to-r from-cyan-400 to-violet-400 hover:shadow-neon-cyan transition-shadow duration-300"
              >
                <span>View My Work</span>
                <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => triggerDownload(PROFILE.resumeUrl, 'Tharunkumar_SK_Resume.pdf')}
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-white bg-white/5 border border-white/20 hover:border-cyan-400/60 hover:bg-cyan-400/10 transition-colors duration-300"
              >
                <HiDownload className="text-lg text-cyan-300 group-hover:translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </motion.button>
            </div>

            {/* Social Links (GitHub, LinkedIn, Gmail Compose) with Animated Redirect */}
            <div className="hero-stagger flex items-center justify-center lg:justify-start gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.12, rotate: -6 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => triggerRedirect(PROFILE.github, 'GitHub')}
                aria-label="GitHub"
                title="GitHub"
                className="w-11 h-11 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors"
              >
                <FaGithub className="text-xl" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.12, rotate: 6 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => triggerRedirect(PROFILE.linkedin, 'LinkedIn')}
                aria-label="LinkedIn"
                title="LinkedIn"
                className="w-11 h-11 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors"
              >
                <FaLinkedin className="text-xl" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.12, rotate: -6 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => triggerRedirect(PROFILE.gmailComposeUrl, 'Gmail Compose')}
                aria-label="Email via Gmail"
                title={`Email ${PROFILE.email}`}
                className="w-11 h-11 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-300 hover:text-violet-300 hover:border-violet-400/50 transition-colors"
              >
                <FaEnvelope className="text-lg" />
              </motion.button>
            </div>
          </div>

          {/* Right Column - Interactive 3D Neural Core */}
          <div className="lg:col-span-5 hero-stagger">
            <Tilt3DCard
              maxTilt={6}
              className="rounded-3xl bg-gradient-to-br from-midnight/95 via-obsidian to-midnight/90 border border-cyan-400/25 p-4 md:p-6 shadow-neon-violet"
            >
              <div className="relative h-[340px] sm:h-[400px] w-full rounded-2xl overflow-hidden bg-obsidian/70 border border-white/10">
                <NeuralCore3D />

                {/* Witty AI Floating Badges */}
                <div className="pointer-events-none absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-obsidian/85 backdrop-blur-md border border-cyan-400/35 text-xs font-mono text-cyan-300">
                  0% Magic · 100% Math
                </div>

                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1.5 rounded-xl bg-obsidian/85 backdrop-blur-md border border-violet-400/35 text-xs font-mono text-violet-200">
                    Training Models, Not Excuses
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-obsidian/85 backdrop-blur-md border border-white/15 text-[11px] font-mono text-slate-300">
                    Drag / Hover 3D Core
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
