import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiPython, SiJavascript, SiCplusplus,
  SiReact, SiNextdotjs, SiNodedotjs, SiFastapi,
  SiTensorflow, SiPytorch, SiOpencv,
  SiGit, SiMongodb
} from 'react-icons/si';
import { FaJava, FaDatabase, FaAws, FaCode } from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Core Programming',
      gradient: 'from-cyan-500 to-blue-500',
      skills: [
        { name: 'Python', icon: <SiPython />, level: 90 },
        { name: 'JavaScript', icon: <SiJavascript />, level: 85 },
        { name: 'SQL', icon: <FaDatabase />, level: 80 },
        { name: 'Java', icon: <FaJava />, level: 75 },
        { name: 'C++', icon: <SiCplusplus />, level: 70 },
      ],
    },
    {
      title: 'Web Stack',
      gradient: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'React', icon: <SiReact />, level: 88 },
        { name: 'Next.js', icon: <SiNextdotjs />, level: 82 },
        { name: 'Node.js', icon: <SiNodedotjs />, level: 85 },
        { name: 'FastAPI', icon: <SiFastapi />, level: 80 },
      ],
    },
    {
      title: 'AI & ML',
      gradient: 'from-green-500 to-teal-500',
      skills: [
        { name: 'TensorFlow', icon: <SiTensorflow />, level: 85 },
        { name: 'PyTorch', icon: <SiPytorch />, level: 80 },
        { name: 'OpenCV', icon: <SiOpencv />, level: 75 },
      ],
    },
    {
      title: 'Tools',
      gradient: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Git', icon: <SiGit />, level: 90 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 85 },
        { name: 'VS Code', icon: <FaCode />, level: 95 },
        { name: 'AWS', icon: <FaAws />, level: 70 },
      ],
    },
  ];

  return (
    <section id="skills" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="glass rounded-2xl p-6 glass-hover relative overflow-hidden"
            >
              {/* Gradient Background */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.gradient}`} />

              {/* Category Title */}
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient}`} />
                {category.title}
              </h3>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                  >
                    {/* Skill Name and Icon */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-cyan-400 text-xl">
                          {skill.icon}
                        </span>
                        <span className="text-gray-300 font-medium text-sm">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 font-semibold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.2,
                          ease: 'easeOut'
                        }}
                        className={`h-full bg-gradient-to-r ${category.gradient} relative`}
                      >
                        {/* Glow Effect */}
                        <motion.div
                          className="absolute right-0 top-0 bottom-0 w-4 bg-white/30 blur-sm"
                          animate={{
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Corner Accent */}
              <motion.div
                className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${category.gradient} opacity-10 blur-2xl`}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: categoryIndex * 0.5
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
