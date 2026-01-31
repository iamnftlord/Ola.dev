import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Front-End',
    skills: ['HTML', 'CSS', 'JavaScript (ES6+)'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'Next.js'],
  },
  {
    title: 'Styling',
    skills: ['Tailwind CSS', 'CSS Modules', 'Responsive Design'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Figma', 'VS Code'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-white/2">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Technical Arsenal</h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg leading-relaxed">
            I leverage a modern toolset to build robust, scalable, and high-performance web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl glass-panel hover:bg-white/5 transition-all duration-300"
            >
              <h3 className="text-xl font-bold mb-6 text-accent-glow uppercase tracking-wider">
                {category.title}
              </h3>
              <div className="flex flex-col gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 text-text-secondary hover:text-white transition-colors"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-primary" />
                    <span className="text-base font-medium leading-none">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
