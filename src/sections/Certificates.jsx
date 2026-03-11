import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaExternalLinkAlt, FaChartLine, FaLaptopCode, FaWindows, FaCogs } from 'react-icons/fa';
import { SiGoogle } from 'react-icons/si';

const Certificates = () => {
  const [expandedOrg, setExpandedOrg] = useState(null);

  const certificateGroups = [
    {
      organization: 'Google',
      icon: <SiGoogle />,
      color: 'cyan',
      certificates: [
        {
          title: 'Google Foundations: Data, Data, Everywhere',
          link: 'https://drive.google.com',
        },
      ],
    },
    {
      organization: 'Microsoft',
      icon: <FaWindows />,
      color: 'blue',
      certificates: [
        {
          title: 'Lakehouses in Microsoft Fabric',
          link: 'https://drive.google.com',
        },
        {
          title: 'End-to-end analytics with Fabric',
          link: 'https://drive.google.com',
        },
        {
          title: 'Apache Spark in Fabric',
          link: 'https://drive.google.com',
        },
        {
          title: 'Responsible Generative AI',
          link: 'https://drive.google.com',
        },
        {
          title: 'Fundamentals of Generative AI',
          link: 'https://drive.google.com',
        },
        {
          title: 'Generative AI with Copilot in Bing',
          link: 'https://drive.google.com',
        },
      ],
    },
    {
      organization: 'MathWorks',
      icon: <FaCogs />,
      color: 'orange',
      certificates: [
        {
          title: 'Deep Learning Onramp',
          link: 'https://drive.google.com',
        },
        {
          title: 'Machine Learning Onramp',
          link: 'https://drive.google.com',
        },
      ],
    },
    {
      organization: 'Celonis',
      icon: <FaChartLine />,
      color: 'purple',
      certificates: [
        {
          title: 'Process Mining Fundamentals',
          link: 'https://drive.google.com',
        },
      ],
    },
    {
      organization: 'Infosys',
      icon: <FaLaptopCode />,
      color: 'green',
      certificates: [
        {
          title: 'DevOps Foundation Certification',
          link: 'https://drive.google.com',
        },
      ],
    },
  ];

  const toggleOrg = (index) => {
    setExpandedOrg(expandedOrg === index ? null : index);
  };

  const colorClasses = {
    cyan: {
      text: 'text-cyan-400',
      bg: 'bg-cyan-400/10',
      border: 'border-cyan-400/30',
      hover: 'hover:border-cyan-400/50',
    },
    blue: {
      text: 'text-blue-400',
      bg: 'bg-blue-400/10',
      border: 'border-blue-400/30',
      hover: 'hover:border-blue-400/50',
    },
    orange: {
      text: 'text-orange-400',
      bg: 'bg-orange-400/10',
      border: 'border-orange-400/30',
      hover: 'hover:border-orange-400/50',
    },
    purple: {
      text: 'text-purple-400',
      bg: 'bg-purple-400/10',
      border: 'border-purple-400/30',
      hover: 'hover:border-purple-400/50',
    },
    green: {
      text: 'text-green-400',
      bg: 'bg-green-400/10',
      border: 'border-green-400/30',
      hover: 'hover:border-green-400/50',
    },
  };

  return (
    <section id="certificates" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            Certificates & <span className="text-gradient">Credentials</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-4">
          {certificateGroups.map((group, index) => {
            const colors = colorClasses[group.color];
            const isExpanded = expandedOrg === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`glass rounded-2xl overflow-hidden border ${colors.border} ${colors.hover} transition-all`}
              >
                {/* Header */}
                <button
                  onClick={() => toggleOrg(index)}
                  className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`text-3xl ${colors.text}`}>
                      {group.icon}
                    </div>
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-white">
                        {group.organization}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {group.certificates.length} {group.certificates.length === 1 ? 'Certificate' : 'Certificates'}
                      </p>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={colors.text}
                  >
                    <FaChevronDown className="text-xl" />
                  </motion.div>
                </button>

                {/* Certificates List */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-gray-800"
                    >
                      <div className="p-6 space-y-3">
                        {group.certificates.map((cert, certIndex) => (
                          <motion.a
                            key={certIndex}
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: certIndex * 0.05 }}
                            className={`flex items-center justify-between p-4 rounded-xl ${colors.bg} border ${colors.border} hover:scale-[1.02] transition-all group`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${colors.bg} ring-2 ${colors.text.replace('text-', 'ring-')}`} />
                              <span className="text-gray-300 group-hover:text-white transition-colors">
                                {cert.title}
                              </span>
                            </div>
                            <FaExternalLinkAlt className={`${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`} />
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
