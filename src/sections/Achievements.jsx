import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { FaCode, FaTrophy, FaClock } from 'react-icons/fa';

const Achievements = () => {
  const stats = [
    {
      icon: <FaCode />,
      value: 15,
      suffix: '+',
      label: 'Projects',
      color: 'cyan',
    },
    {
      icon: <FaTrophy />,
      value: 5,
      suffix: '+',
      label: 'Hackathons',
      color: 'purple',
    },
    {
      icon: <FaClock />,
      value: 1000,
      suffix: '+',
      label: 'Hours Coding',
      color: 'green',
    },
  ];

  return (
    <section id="achievements" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            Achievements & <span className="text-gradient">Milestones</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl p-8 text-center relative overflow-hidden group"
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`text-6xl text-${stat.color}-400 mb-6 inline-block`}
                >
                  {stat.icon}
                </motion.div>

                {/* Number with CountUp */}
                <div className="text-6xl font-bold mb-2 text-gradient">
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                  <span>{stat.suffix}</span>
                </div>

                {/* Label */}
                <p className="text-xl text-gray-400 font-medium">{stat.label}</p>
              </div>

              {/* Animated Border */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                animate={{
                  boxShadow: [
                    `0 0 20px rgba(6, 182, 212, 0)`,
                    `0 0 30px rgba(6, 182, 212, 0.3)`,
                    `0 0 20px rgba(6, 182, 212, 0)`,
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.3,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
