import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';

const About = () => {
  const education = [
    {
      icon: <FaSchool />,
      title: 'High School',
      year: '2018 - 2020',
      description: 'Completed secondary education with strong focus on science and mathematics'
    },
    {
      icon: <FaGraduationCap />,
      title: 'RMKCET – AI & DS',
      subtitle: 'B.Tech in Artificial Intelligence & Data Science',
      year: '2021 - 2025',
      cgpa: 'CGPA: 7.25',
      description: 'Pre-Final Year student specializing in AI, ML, and Full Stack Development'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - About Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass p-8 rounded-2xl">
              <ul className="space-y-4 text-lg text-gray-300 leading-relaxed list-disc pl-6">
                <li>
                  I’m currently pursuing <span className="text-cyan-400 font-semibold">B.Tech in Artificial Intelligence & Data Science</span> at <span className="text-cyan-400 font-semibold">RMK College of Engineering and Technology</span> (CGPA: <span className="text-cyan-400 font-semibold">7.25</span>).
                </li>
                <li>
                  I’m interested in building <span className="text-purple-400 font-semibold">full-stack applications</span>, designing <span className="text-purple-400 font-semibold">backend systems</span>, and working with <span className="text-purple-400 font-semibold">data</span> to create meaningful insights.
                </li>
                <li>
                  I work primarily with <span className="text-cyan-400 font-semibold">Java</span>, <span className="text-cyan-400 font-semibold">SQL</span>, and <span className="text-cyan-400 font-semibold">REST APIs</span> to develop scalable applications.
                </li>
                <li>
                  I have also implemented <span className="text-purple-400 font-semibold">machine learning models</span> as part of my academic and personal projects, and I’m exploring <span className="text-purple-400 font-semibold">cloud fundamentals</span> to understand modern deployment practices.
                </li>
                <li>
                  I actively participate in <span className="text-cyan-400 font-semibold">hackathons</span> and continuously improve my technical skills through hands-on learning and real-world projects.
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right Side - Education Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-cyan-400 mb-8">Education Journey</h3>
            
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass p-6 rounded-2xl glass-hover relative overflow-hidden"
              >
                {/* Timeline Line */}
                {index !== education.length - 1 && (
                  <div className="absolute left-8 top-full w-0.5 h-6 bg-gradient-to-b from-cyan-400 to-transparent" />
                )}

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="text-4xl text-cyan-400 mt-1">
                    {edu.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-xl font-bold text-white">{edu.title}</h4>
                      <span className="text-sm text-gray-400 px-3 py-1 rounded-full bg-gray-800/50">
                        {edu.year}
                      </span>
                    </div>
                    
                    {edu.subtitle && (
                      <p className="text-cyan-400 font-medium mb-1">{edu.subtitle}</p>
                    )}
                    
                    {edu.cgpa && (
                      <p className="text-purple-400 font-semibold mb-2">{edu.cgpa}</p>
                    )}
                    
                    <p className="text-gray-400 text-sm">{edu.description}</p>
                  </div>
                </div>

                {/* Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0"
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: index * 0.5
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
