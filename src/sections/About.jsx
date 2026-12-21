import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FaGraduationCap,
  FaMapMarkerAlt,
  FaPython,
  FaDatabase,
  FaLayerGroup,
  FaRobot,
  FaBolt,
} from 'react-icons/fa';
import Tilt3DCard from '../components/Tilt3DCard';
import {
  AntigravityLogo,
  MicrosoftLogo,
  N8nLogo,
  OllamaLogo,
  OpenAILogo,
} from '../components/BrandLogos';
import { ABOUT_HIGHLIGHTS, EDUCATION, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const TOP_HALO_BADGES = [
  {
    label: 'OpenAI / LLMs',
    icon: <OpenAILogo className="w-4 h-4 text-cyan-300" />,
    styleClass: 'bg-obsidian text-cyan-200 border-cyan-400/40',
  },
  {
    label: 'Ollama',
    icon: <OllamaLogo className="w-4 h-4 text-white" />,
    styleClass: 'bg-obsidian text-white border-slate-700',
  },
  {
    label: 'RAG',
    icon: <FaLayerGroup className="text-sm text-violet-200" />,
    styleClass: 'bg-violet-700 text-white border-violet-500',
  },
  {
    label: 'Azure',
    icon: <MicrosoftLogo className="w-4 h-4" />,
    styleClass: 'bg-obsidian text-slate-100 border-sky-400/40',
  },
];

const SIDE_LEFT_BADGES = [
  {
    label: 'n8n',
    icon: <N8nLogo className="w-4 h-4" />,
    styleClass: 'bg-obsidian text-rose-300 border-rose-400/40',
  },
  {
    label: 'Agentic AI',
    icon: <FaRobot className="text-sm text-cyan-300" />,
    styleClass: 'bg-indigo-950 text-cyan-200 border-indigo-400/40',
  },
];

const SIDE_RIGHT_BADGES = [
  {
    label: 'Antigravity',
    icon: <AntigravityLogo className="w-4 h-4" />,
    styleClass: 'bg-obsidian text-cyan-200 border-violet-400/45',
  },
  {
    label: 'XGBoost',
    icon: <FaBolt className="text-sm text-amber-300" />,
    styleClass: 'bg-obsidian text-amber-200 border-amber-400/40',
  },
];

const BOTTOM_HALO_BADGES = [
  {
    label: 'Python',
    icon: <FaPython className="text-base" />,
    styleClass: 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white border-transparent',
  },
  {
    label: 'SQL',
    icon: <FaDatabase className="text-sm" />,
    styleClass: 'bg-gradient-to-br from-violet-600 to-indigo-700 text-white border-transparent',
  },
];

const HaloBadge = ({ badge }) => (
  <div
    className={`float-badge inline-flex items-center gap-2 px-3 py-2 rounded-2xl border shadow-lg ${badge.styleClass}`}
  >
    {badge.icon}
    <span className="text-[11px] font-mono font-semibold whitespace-nowrap">{badge.label}</span>
  </div>
);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.to('.float-badge', {
        y: -5,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-crisp text-slate-900 bg-grid-light overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Side - Framed 3D Card Surrounded Evenly by Non-Overlapping AI Logos */}
          <div className="lg:col-span-5 about-reveal flex flex-col items-center gap-4">
            {/* Top Row - 4 Evenly Spaced Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {TOP_HALO_BADGES.map((badge) => (
                <HaloBadge key={badge.label} badge={badge} />
              ))}
            </div>

            {/* Middle Row - Side Rails + Unobstructed 3D Profile Card */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
              <div className="flex sm:flex-col items-center justify-center gap-3 shrink-0">
                {SIDE_LEFT_BADGES.map((badge) => (
                  <HaloBadge key={badge.label} badge={badge} />
                ))}
              </div>

              <Tilt3DCard
                baseRotate={-2}
                maxTilt={9}
                className="w-full max-w-[275px] rounded-[2rem] bg-obsidian text-white p-6 shadow-card-3d border-2 border-slate-900 shrink-0"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-cyan-400/15 text-cyan-300 text-[11px] font-mono border border-cyan-400/30">
                    AI &amp; ML PROFILE
                  </span>
                  <MicrosoftLogo className="w-5 h-5" />
                </div>

                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-600 flex items-center justify-center font-heading text-2xl font-extrabold text-obsidian mb-5 shadow-neon-cyan">
                  TSK
                </div>

                <h3 className="font-heading text-xl font-bold text-white mb-1">{PROFILE.name}</h3>
                <p className="text-cyan-300 text-xs font-medium mb-4">
                  AI &amp; ML Engineer · Agentic Workflows
                </p>

                <div className="space-y-2.5 text-xs text-slate-300 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-violet-400 shrink-0" />
                    <span>{PROFILE.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaGraduationCap className="text-cyan-400 shrink-0" />
                    <span>RMKCET · CGPA 7.25 · 2027 Batch</span>
                  </div>
                </div>
              </Tilt3DCard>

              <div className="flex sm:flex-col items-center justify-center gap-3 shrink-0">
                {SIDE_RIGHT_BADGES.map((badge) => (
                  <HaloBadge key={badge.label} badge={badge} />
                ))}
              </div>
            </div>

            {/* Bottom Row - Evenly Spaced Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {BOTTOM_HALO_BADGES.map((badge) => (
                <HaloBadge key={badge.label} badge={badge} />
              ))}
            </div>
          </div>

          {/* Right Side - "Hello!" Story + Education */}
          <div className="lg:col-span-7 space-y-8">
            <div className="about-reveal">
              <span className="inline-block font-mono text-xs uppercase tracking-widest text-violet-700 font-semibold mb-2">
                About Me
              </span>
              <h2 className="font-heading text-5xl md:text-6xl font-extrabold text-slate-950 tracking-tight mb-5">
                Hello<span className="text-gradient">!</span>
              </h2>
              <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed">
                {ABOUT_HIGHLIGHTS.map((item, idx) => (
                  <p key={idx}>{item}</p>
                ))}
              </div>
            </div>

            {/* Education Cards (Active Backlogs removed) */}
            <div className="about-reveal grid sm:grid-cols-2 gap-4">
              {EDUCATION.map((edu, idx) => (
                <Tilt3DCard
                  key={idx}
                  maxTilt={6}
                  glareColor="rgba(139, 92, 246, 0.14)"
                  className="rounded-2xl bg-white p-6 border border-slate-200 shadow-lg"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-950 text-cyan-300">
                      {edu.period}
                    </span>
                    <span className="text-xs font-semibold text-violet-700">{edu.badge}</span>
                  </div>
                  <h4 className="font-heading text-lg font-bold text-slate-950 mb-1">
                    {edu.institution}
                  </h4>
                  <p className="text-sm text-slate-600 mb-2">{edu.degree}</p>
                  <p className="text-xs font-mono font-semibold text-slate-800">{edu.meta}</p>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
