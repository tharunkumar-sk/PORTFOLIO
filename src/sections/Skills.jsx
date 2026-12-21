import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  FaBrain,
  FaRobot,
  FaLayerGroup,
  FaPython,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaBolt,
  FaChartLine,
  FaShieldAlt,
  FaTerminal,
  FaCode,
} from 'react-icons/fa';
import { SiMysql, SiStreamlit, SiFastapi } from 'react-icons/si';
import Tilt3DCard from '../components/Tilt3DCard';
import { MicrosoftLogo, N8nLogo } from '../components/BrandLogos';
import { GENAI_SPOTLIGHT, SKILL_CATEGORIES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const GENAI_LOGO_MAP = {
  llms: <FaBrain className="text-xl text-cyan-300" />,
  rag: <FaLayerGroup className="text-xl text-violet-300" />,
  agentic: <FaRobot className="text-xl text-indigo-300" />,
  responsible: <FaShieldAlt className="text-xl text-cyan-300" />,
  ollama: <FaTerminal className="text-lg text-slate-100" />,
  n8n: <N8nLogo className="w-6 h-6" />,
  antigravity: <FaCode className="text-xl text-violet-300" />,
};

const SKILL_ICON_MAP = {
  Python: <FaPython className="text-cyan-300" />,
  SQL: <FaDatabase className="text-cyan-300" />,
  MySQL: <SiMysql className="text-cyan-300" />,
  'Linear Regression': <FaChartLine className="text-violet-300" />,
  'Logistic Regression': <FaChartLine className="text-violet-300" />,
  'Random Forest': <FaBolt className="text-violet-300" />,
  XGBoost: <FaBolt className="text-violet-300" />,
  SHAP: <FaBrain className="text-violet-300" />,
  SMOTE: <FaLayerGroup className="text-violet-300" />,
  'Microsoft Azure': <MicrosoftLogo className="w-4 h-4" />,
  Streamlit: <SiStreamlit className="text-rose-400" />,
  FastAPI: <SiFastapi className="text-emerald-400" />,
  Git: <FaGitAlt className="text-orange-400" />,
  GitHub: <FaGithub className="text-white" />,
};

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-flip-card', {
        rotateX: 25,
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-midnight text-white bg-grid-dark overflow-hidden perspective-1000"
    >
      <div className="pointer-events-none absolute top-10 right-1/4 w-96 h-96 rounded-full bg-violet-600/15 blur-[130px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block font-mono text-xs uppercase tracking-widest text-cyan-300 mb-2">
              Technical Arsenal
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold mb-4">
              Core <span className="text-gradient">Skills &amp; AI Stack</span>
            </h2>
            <p className="text-slate-300 text-sm md:text-base">
              Focused on Predictive Machine Learning, Explainable AI, LLMs, RAG, and Agentic Automation.
            </p>
          </div>

          {/* Dedicated Animated GenAI / LLM / RAG / Agentic AI Box matching uploaded screenshot */}
          <div className="skill-flip-card mb-10">
            <Tilt3DCard
              maxTilt={4}
              glareColor="rgba(34, 211, 238, 0.2)"
              className="relative rounded-[2rem] p-[2px] overflow-hidden shadow-neon-violet"
            >
              {/* Animated rotating conic gradient border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[120%] animate-spin-slow bg-[conic-gradient(from_0deg,#22d3ee_0deg,#8b5cf6_120deg,#050814_200deg,#22d3ee_360deg)]"
              />

              <div className="relative rounded-[calc(2rem-2px)] bg-obsidian/95 backdrop-blur-xl p-7 md:p-10">
                <div className="mb-8">
                  <span className="inline-block font-mono text-xs uppercase tracking-widest text-cyan-300 font-semibold mb-2">
                    {GENAI_SPOTLIGHT.eyebrow}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    {GENAI_SPOTLIGHT.title}
                  </h3>
                  <p className="text-slate-300 text-sm md:text-base max-w-3xl">
                    {GENAI_SPOTLIGHT.description}
                  </p>
                </div>

                {/* 3-Column Card Grid matching the uploaded screenshot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {GENAI_SPOTLIGHT.items.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      whileHover={{ y: -6, scale: 1.02 }}
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        y: {
                          duration: 3,
                          repeat: Infinity,
                          delay: idx * 0.22,
                          ease: 'easeInOut',
                        },
                      }}
                      className="rounded-2xl bg-midnight/85 border border-white/15 hover:border-cyan-400/60 px-6 py-7 flex flex-col items-center text-center gap-3 shadow-lg transition-colors"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                        {GENAI_LOGO_MAP[item.logo]}
                      </div>
                      <div>
                        <div className="font-heading text-base font-bold text-white">
                          {item.name}
                        </div>
                        <div className="text-xs font-mono text-slate-400 mt-1">
                          {item.tag}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* 3 Animated 3D Skill Category Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((group, idx) => {
              const isCyan = group.accent === 'cyan';
              return (
                <div key={group.title} className="skill-flip-card">
                  <Tilt3DCard
                    baseRotate={idx === 0 ? -1.5 : idx === 2 ? 1.5 : 0}
                    maxTilt={9}
                    glareColor={isCyan ? 'rgba(34, 211, 238, 0.18)' : 'rgba(139, 92, 246, 0.2)'}
                    className={`h-full rounded-3xl bg-obsidian/95 p-7 border ${
                      isCyan ? 'border-cyan-400/30' : 'border-violet-400/30'
                    } shadow-card-3d`}
                  >
                    <div className="flex items-center gap-2.5 mb-6">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          isCyan ? 'bg-cyan-400 shadow-neon-cyan' : 'bg-violet-400 shadow-neon-violet'
                        }`}
                      />
                      <h3 className="font-heading text-xl font-bold text-white">
                        {group.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {group.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ scale: 1.07, y: -2 }}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium border transition-colors ${
                            isCyan
                              ? 'bg-cyan-400/10 text-cyan-100 border-cyan-400/25 hover:border-cyan-300'
                              : 'bg-violet-500/10 text-violet-100 border-violet-400/25 hover:border-violet-300'
                          }`}
                        >
                          {SKILL_ICON_MAP[skill]}
                          <span>{skill}</span>
                        </motion.span>
                      ))}
                    </div>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
