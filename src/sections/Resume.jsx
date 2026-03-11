import React from 'react';
import { motion } from 'framer-motion';
import { HiDownload, HiDocumentText } from 'react-icons/hi';

const Resume = () => {
  return (
    <section id="resume" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-12 text-center relative overflow-hidden"
          >
            {/* Animated Background Gradient */}
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 blur-3xl"
            />

            <div className="relative z-10">
              {/* Icon */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="text-7xl text-cyan-400 mb-6 inline-block"
              >
                <HiDocumentText />
              </motion.div>

              {/* Title */}
              <h2 className="text-4xl font-bold mb-4">
                My <span className="text-gradient">Resume</span>
              </h2>

              {/* Description */}
              <p className="text-gray-400 text-lg mb-8">
                Full detailed resume with experience, education, and skills.
              </p>

              {/* Download Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass px-8 py-4 rounded-full font-semibold text-cyan-400 border-cyan-400/30 hover:border-cyan-400/50 transition-all flex items-center gap-3 mx-auto opacity-50 cursor-not-allowed"
                disabled
              >
                <HiDownload className="text-2xl" />
                Download Resume
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
