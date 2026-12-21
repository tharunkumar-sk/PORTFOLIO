import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaAward, FaCertificate, FaEye, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import { HiDownload } from 'react-icons/hi';
import Tilt3DCard from '../components/Tilt3DCard';
import { CERT_BRAND_ICON } from '../components/BrandLogos';
import { useActionFeedback } from '../components/ActionFeedback';
import { CERTIFICATE_GROUPS, PROFILE } from '../data/portfolioData';

const Certificates = () => {
  const [selectedOrg, setSelectedOrg] = useState('All');
  const [activeCert, setActiveCert] = useState(null);
  const { triggerDownload, triggerRedirect } = useActionFeedback();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const orgNames = useMemo(
    () => ['All', ...CERTIFICATE_GROUPS.map((g) => g.organization)],
    []
  );

  const visibleCertificates = useMemo(() => {
    const groups =
      selectedOrg === 'All'
        ? CERTIFICATE_GROUPS
        : CERTIFICATE_GROUPS.filter((g) => g.organization === selectedOrg);

    return groups.flatMap((group) =>
      group.certificates.map((cert) => ({
        ...cert,
        organization: group.organization,
        accent: group.accent,
      }))
    );
  }, [selectedOrg]);

  return (
    <section
      id="certificates"
      className="relative py-24 md:py-32 bg-crisp text-slate-900 bg-grid-light overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block font-mono text-xs uppercase tracking-widest text-violet-700 font-semibold mb-2">
                Verified Credentials
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">
                Certifications &amp; <span className="text-gradient">Badges</span>
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Click any certificate card to preview the verified credential.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {orgNames.map((org) => {
                const active = selectedOrg === org;
                return (
                  <button
                    key={org}
                    type="button"
                    onClick={() => setSelectedOrg(org)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-obsidian text-cyan-300 shadow-lg'
                        : 'bg-white text-slate-700 border border-slate-300 hover:border-violet-500'
                    }`}
                  >
                    {org}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {visibleCertificates.map((cert) => {
              const isCyan = cert.accent === 'cyan';
              const BrandIcon = CERT_BRAND_ICON[cert.organization];

              return (
                <Tilt3DCard
                  key={`${cert.organization}-${cert.title}`}
                  maxTilt={7}
                  glareColor={isCyan ? 'rgba(34, 211, 238, 0.14)' : 'rgba(139, 92, 246, 0.16)'}
                  className="rounded-2xl bg-white p-5 border border-slate-200 shadow-md hover:border-cyan-500/60 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="w-full text-left flex flex-col justify-between h-full group"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 shadow-sm">
                          {BrandIcon && <BrandIcon className="w-6 h-6" />}
                        </div>
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-100 text-slate-700">
                          {cert.category}
                        </span>
                      </div>

                      <h3 className="font-heading text-base font-bold text-slate-950 group-hover:text-violet-700 transition-colors mb-1">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                        <FaCertificate className={isCyan ? 'text-cyan-600' : 'text-violet-600'} />
                        <span>Issued by {cert.organization}</span>
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-cyan-700 group-hover:text-violet-700">
                        <FaEye />
                        <span>View</span>
                      </span>
                    </div>
                  </button>
                </Tilt3DCard>
              );
            })}
          </div>

          {/* Resume Download Callout */}
          <Tilt3DCard
            maxTilt={4}
            className="rounded-3xl bg-obsidian text-white p-8 md:p-10 border border-slate-900 shadow-card-3d flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-obsidian flex items-center justify-center text-2xl shrink-0">
                <FaAward />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-white mb-1">
                  Want the full single-page resume?
                </h3>
                <p className="text-sm text-slate-300">
                  Download the PDF covering my AI/ML projects, certifications, and academic background.
                </p>
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => triggerDownload(PROFILE.resumeUrl, 'Tharunkumar_SK_Resume.pdf')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-obsidian bg-gradient-to-r from-cyan-400 to-violet-400 hover:shadow-neon-cyan transition-shadow shrink-0"
            >
              <HiDownload className="text-lg" />
              <span>Download Resume PDF</span>
            </motion.button>
          </Tilt3DCard>
        </div>
      </div>

      {/* 3D Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[95] bg-obsidian/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateX: 12, y: 24 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl p-[2px] bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-600 shadow-neon-violet"
            >
              <div className="rounded-[calc(1.5rem-2px)] bg-obsidian text-white overflow-hidden flex flex-col max-h-[88vh]">
                {/* Modal Header */}
                <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                      {activeCert.organization} · {activeCert.category}
                    </span>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white truncate">
                      {activeCert.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => triggerRedirect(activeCert.fileUrl, activeCert.title)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-cyan-400/20 text-xs font-semibold text-cyan-200 border border-cyan-400/30 transition-colors"
                    >
                      <FaExternalLinkAlt className="text-[11px]" />
                      <span className="hidden sm:inline">Open Tab</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerDownload(
                          activeCert.fileUrl,
                          `${activeCert.title.replace(/[^a-z0-9]+/gi, '_')}.pdf`
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 text-xs font-semibold text-obsidian"
                    >
                      <HiDownload className="text-sm" />
                      <span className="hidden sm:inline">Download</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCert(null)}
                      aria-label="Close preview"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-rose-500/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                    >
                      <FaTimes />
                    </button>
                  </div>
                </div>

                {/* Modal Viewer Body */}
                <div className="p-4 sm:p-6 bg-midnight/90 flex-1 overflow-auto flex items-center justify-center">
                  {activeCert.previewImage ? (
                    <img
                      src={activeCert.previewImage}
                      alt={activeCert.title}
                      className="max-h-[65vh] w-auto rounded-2xl border border-white/10 shadow-xl object-contain"
                    />
                  ) : (
                    <iframe
                      src={`${activeCert.fileUrl}#toolbar=0&navpanes=0`}
                      title={activeCert.title}
                      className="w-full h-[65vh] rounded-2xl border border-white/10 bg-white"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
