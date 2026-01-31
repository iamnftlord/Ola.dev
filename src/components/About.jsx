import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Layout, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    { 
      icon: <Target size={24} />, 
      title: 'Problem Solving', 
      desc: 'I enjoy tackling complex challenges and finding elegant, efficient solutions.' 
    },
    { 
      icon: <Users size={24} />, 
      title: 'Collaboration', 
      desc: 'I value working closely with teams to build cohesive and impactful products.' 
    },
    { 
      icon: <Layout size={24} />, 
      title: 'Attention to Detail', 
      desc: 'Consistency and precision guide every pixel and line of code I write.' 
    },
    { 
      icon: <Zap size={24} />, 
      title: 'Performance', 
      desc: 'I prioritize speed and accessibility to ensure the best user experience.' 
    },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              A human-centric approach to <span className="text-accent-primary">software.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
              <p>
                I’m a Front-End Engineer focused on building interfaces that are clear, fast, and easy to use. I care deeply about how users experience products, not just how they look.
              </p>
              <p>
                I enjoy working closely with designers, product managers, and other engineers to translate ideas into reliable, production-ready interfaces. I value clean code, thoughtful structure, and consistency across the UI.
              </p>
              <p>
                Performance, accessibility, and responsiveness guide my decisions. I pay attention to details that improve usability, maintainability, and long-term scalability.
              </p>
              <p>
                I’m most motivated when building real products that solve real problems and can be used by real people.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl glass-panel hover:border-accent-primary/20 transition-colors group"
              >
                <div className="w-12 h-12 bg-accent-primary/10 rounded-2xl flex items-center justify-center text-accent-primary mb-6 group-hover:bg-accent-primary group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
