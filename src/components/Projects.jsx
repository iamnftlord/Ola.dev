import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Code2, Layers } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'SaaS Dashboard Interface',
    description: 'A responsive dashboard for managing users, analytics, and settings.',
    problem: 'Users needed a clear way to view key metrics and manage data without feeling overwhelmed.',
    solution: 'Designed and built a modular dashboard layout with reusable components and consistent spacing, optimized for both desktop and tablet.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    links: { demo: '#', github: '#' }
  },
  {
    id: 2,
    title: 'Fintech / Crypto Tracking App',
    description: 'A front-end application for tracking wallet balances and transaction activity.',
    problem: 'Crypto users struggle to monitor multiple wallets in one place with a clean UI.',
    solution: 'Built a fast, responsive interface with clear data hierarchy and accessible components to improve readability and trust.',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    links: { demo: '#', github: '#' }
  },
  {
    id: 3,
    title: 'E-Commerce Frontend',
    description: 'A modern e-commerce storefront with product listings and cart functionality.',
    problem: 'Users needed a smooth browsing experience across devices without slow load times.',
    solution: 'Implemented optimized layouts, reusable UI components, and mobile-first design for performance and clarity.',
    tech: ['React', 'JavaScript', 'CSS Modules'],
    links: { demo: '#', github: '#' }
  },
  {
    id: 4,
    title: 'Product Landing Page',
    description: 'A marketing landing page for a SaaS product.',
    problem: 'The product needed a clear value proposition and strong conversion flow.',
    solution: 'Designed and built a clean landing page with strong typography, clear sections, and optimized call-to-action placement.',
    tech: ['Next.js', 'Tailwind CSS'],
    links: { demo: '#', github: '#' }
  },
];

const Projects = () => {
  return (
    <section id="work" className="section-padding relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Selected Projects</h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg leading-relaxed">
            A showcase of my work focusing on performance, user experience, and solving real-world business problems.
          </p>
        </motion.div>

        <div className="flex flex-col gap-16 md:gap-24">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
            >
              {/* project visual placeholder */}
              <div className="w-full lg:w-1/2 aspect-video rounded-3xl glass-panel relative overflow-hidden group">
                <div className="absolute inset-0 bg-accent-primary/5 group-hover:bg-accent-primary/10 transition-colors" />
                <div className="absolute inset-x-8 bottom-0 top-12 bg-background/40 border-x border-t border-white/10 rounded-t-2xl backdrop-blur-sm p-4 hidden md:block">
                  <div className="flex gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-amber-500/50" />
                    <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="h-4 w-1/3 bg-white/5 rounded" />
                    <div className="h-20 w-full bg-white/5 rounded" />
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  {index % 2 === 0 ? <Code2 size={64} className="text-accent-primary/20" /> : <Layers size={64} className="text-accent-primary/20" />}
                </div>
              </div>

              {/* project content */}
              <div className="w-full lg:w-1/2">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs font-bold text-accent-glow bg-accent-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                <p className="text-text-secondary text-lg mb-8">{project.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-2">Problem</h4>
                    <p className="text-text-secondary text-base leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-2">Solution</h4>
                    <p className="text-text-secondary text-base leading-relaxed">{project.solution}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <a href={project.links.demo} className="flex items-center gap-2 text-white font-bold hover:text-accent-primary transition-colors">
                    Live Demo <ExternalLink size={18} />
                  </a>
                  <a href={project.links.github} className="flex items-center gap-2 text-text-secondary font-bold hover:text-white transition-colors">
                    GitHub Repo <Github size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
