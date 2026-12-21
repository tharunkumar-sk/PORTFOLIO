import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaCheckCircle, FaLayerGroup } from 'react-icons/fa';
import Tilt3DCard from '../components/Tilt3DCard';
import { CognizantLogo, EconomicTimesLogo, NotionLogo } from '../components/BrandLogos';
import { useActionFeedback } from '../components/ActionFeedback';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const { triggerRedirect } = useActionFeedback();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 40,
        opacity: 0,
        duration: 0.7,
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

  const renderBrandBadge = (project) => {
    if (project.brandLogo === 'cognizant') {
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-cyan-400/35">
          <CognizantLogo />
        </div>
      );
    }
    if (project.brandLogo === 'economictimes') {
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-rose-400/35">
          <EconomicTimesLogo />
        </div>
      );
    }
    if (project.brandLogo === 'notion') {
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-slate-400/35">
          <NotionLogo />
        </div>
      );
    }
    return (
      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-cyan-400/15 text-cyan-300 border border-cyan-400/30">
        <FaLayerGroup />
        <span>{project.context}</span>
      </span>
    );
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-obsidian text-white bg-grid-dark overflow-hidden"
    >
      <div className="pointer-events-none absolute top-16 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="inline-block font-mono text-xs uppercase tracking-widest text-cyan-300 font-semibold mb-2">
                Selected Work
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight">
                Featured <span className="text-gradient">Projects</span>
              </h2>
            </div>
            <p className="text-slate-300 max-w-md text-sm md:text-base">
              Real-world AI systems built for healthcare risk navigation, insurance fraud detection, and interactive productivity.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <div key={project.id} className="project-card">
                <Tilt3DCard
                  baseRotate={idx === 1 ? 0 : idx === 0 ? -1.5 : 1.5}
                  maxTilt={8}
                  glareColor="rgba(34, 211, 238, 0.18)"
                  className="h-full rounded-3xl bg-midnight/95 text-white p-7 border border-white/15 shadow-card-3d flex flex-col justify-between"
                >
                  <div>
                    <div className={`h-1.5 w-20 rounded-full bg-gradient-to-r ${project.accent} mb-5`} />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      {renderBrandBadge(project)}
                      <span className="text-[11px] font-mono text-slate-400">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl font-bold text-white mb-3">
                      {project.title}
                    </h3>

                    <p className="text-slate-300 text-sm leading-relaxed mb-5">
                      {project.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {project.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300"
                        >
                          <FaCheckCircle className="text-cyan-400 mt-0.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-white/10 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/5 text-slate-200 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => triggerRedirect(project.github, 'GitHub')}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:text-white transition-colors w-fit"
                    >
                      <FaGithub className="text-base" />
                      <span>View on GitHub</span>
                    </button>
                  </div>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
