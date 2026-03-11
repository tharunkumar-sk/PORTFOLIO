import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { SiReact, SiPython, SiTensorflow, SiMongodb, SiNodedotjs, SiFlutter } from 'react-icons/si';

const Projects = () => {
  const projects = [
    {
      title: 'Chronic Disease Management System',
      description: 'AI-powered healthcare monitoring system that tracks patient metrics and predicts health risks using machine learning models.',
      tags: ['Python', 'TensorFlow', 'React', 'FastAPI', 'MongoDB'],
      icons: [<SiPython />, <SiTensorflow />, <SiReact />, <SiMongodb />],
      github: 'https://github.com',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Women Safety Mobile Application',
      description: 'Emergency alert system with live tracking and safety-based features for real-time protection.',
      tags: ['Flutter', 'Firebase', 'Google Maps API', 'Node.js'],
      icons: [<SiFlutter />, <SiNodedotjs />],
      github: 'https://github.com',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'AI Travel Planner',
      description: 'AI-based itinerary recommendation system that optimizes routes and budgets dynamically.',
      tags: ['Python', 'OpenAI', 'React', 'Node.js', 'MongoDB'],
      icons: [<SiPython />, <SiReact />, <SiNodedotjs />, <SiMongodb />],
      github: 'https://github.com',
      gradient: 'from-green-500 to-teal-500',
    },
  ];

  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="projects" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="glass rounded-2xl p-6 relative overflow-hidden group"
            >
              {/* Gradient Background on Hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              />

              {/* Border Glow Effect */}
              <div className={`absolute inset-0 rounded-2xl transition-all duration-300 ${
                hoveredIndex === index 
                  ? 'ring-2 ring-cyan-400/50 shadow-lg shadow-cyan-400/20' 
                  : ''
              }`} />

              <div className="relative z-10">
                {/* Tech Icons */}
                <div className="flex gap-3 text-3xl text-cyan-400 mb-4">
                  {project.icons.map((icon, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      {icon}
                    </motion.div>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    <FaGithub className="text-xl" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    <FaExternalLinkAlt className="text-lg" />
                    <span className="text-sm font-medium">Demo</span>
                  </a>
                </div>
              </div>

              {/* Animated Corner Accent */}
              <motion.div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${project.gradient} opacity-20 blur-2xl`}
                animate={{
                  scale: hoveredIndex === index ? 1.5 : 1,
                  opacity: hoveredIndex === index ? 0.3 : 0.2,
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
