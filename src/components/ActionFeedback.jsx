import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCheckCircle, FaFilePdf } from 'react-icons/fa';

const ActionFeedbackContext = createContext({
  triggerDownload: () => {},
  triggerRedirect: () => {},
});

export const useActionFeedback = () => useContext(ActionFeedbackContext);

/**
 * Provider rendering a centered 3D animation overlay during resume/certificate PDF downloads,
 * while opening external links directly in a new tab.
 */
export const ActionFeedbackProvider = ({ children }) => {
  const [feedback, setFeedback] = useState(null);
  const timerRef = useRef(null);
  const stageTimerRef = useRef(null);

  const clearTimers = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (stageTimerRef.current) clearTimeout(stageTimerRef.current);
  };

  const triggerDownload = useCallback((url, filename = 'Tharunkumar_SK_Resume.pdf') => {
    clearTimers();
    setFeedback({
      title: 'Preparing Resume PDF',
      subtitle: filename,
      stage: 'preparing',
      url,
    });

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    stageTimerRef.current = setTimeout(() => {
      setFeedback((prev) =>
        prev ? { ...prev, title: 'Download Started!', stage: 'done' } : prev
      );
    }, 850);

    timerRef.current = setTimeout(() => {
      setFeedback(null);
    }, 2400);
  }, []);

  const triggerRedirect = useCallback((url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <ActionFeedbackContext.Provider value={{ triggerDownload, triggerRedirect }}>
      {children}

      <AnimatePresence>
        {feedback && (
          <motion.div
            key={feedback.url}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFeedback(null)}
            className="fixed inset-0 z-[100] bg-obsidian/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.84, rotateX: 20, y: 24 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl p-[2px] bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-600 shadow-neon-cyan"
            >
              <div className="relative rounded-[calc(1.5rem-2px)] bg-obsidian/95 p-7 text-center overflow-hidden">
                {/* Animated Shimmer Sweep */}
                <motion.div
                  initial={{ x: '-120%' }}
                  animate={{ x: '220%' }}
                  transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.4, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent skew-x-[-20deg]"
                />

                {/* Orbiting 3D Icon Ring */}
                <div className="relative w-20 h-20 mx-auto mb-5 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/70"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-2 rounded-full border border-violet-400/60"
                  />

                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center">
                    {feedback.stage === 'done' ? (
                      <motion.div
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                      >
                        <FaCheckCircle className="text-2xl text-emerald-400" />
                      </motion.div>
                    ) : (
                      <motion.div
                        animate={{ y: [0, 4, 0] }}
                        transition={{ duration: 0.65, repeat: Infinity }}
                      >
                        <FaFilePdf className="text-2xl text-cyan-300" />
                      </motion.div>
                    )}
                  </div>
                </div>

                <h3 className="font-heading text-xl font-bold text-white mb-1">
                  {feedback.title}
                </h3>
                <p className="text-xs font-mono text-cyan-300 truncate mb-5">
                  {feedback.subtitle}
                </p>

                {/* Animated Progress Sweep */}
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-500"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ActionFeedbackContext.Provider>
  );
};
