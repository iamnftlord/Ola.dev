import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="section-padding bg-background relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            Let's build something <span className="gradient-text">extraordinary.</span>
          </h2>
          <p className="text-xl text-text-secondary mb-12 leading-relaxed max-w-2xl mx-auto">
            I’m always open to discussing new opportunities, collaborations, or interesting products.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-20">
            <a
              href="mailto:yourname@email.com"
              className="group flex items-center gap-3 px-10 py-5 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-all text-lg shadow-xl shadow-white/5"
            >
              <Mail size={22} />
              yourname@email.com
            </a>
            
            <div className="flex gap-4">
              {[
                { Icon: Github, href: "github.com/yourusername" },
                { Icon: Linkedin, href: "linkedin.com/in/yourusername" },
                { Icon: Twitter, href: "twitter.com/yourusername" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={`https://${social.href}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 bg-white/5 border border-white/10 rounded-full text-white hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  <social.Icon size={24} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-sm text-text-secondary">
            <p>&copy; {new Date().getFullYear()} Front-End Engineer Portfolio. All rights reserved.</p>
          </div>
          
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-sm font-bold text-white hover:text-accent-primary transition-colors"
          >
            Back to top
            <div className="p-2 bg-white/5 rounded-full group-hover:bg-accent-primary/10 transition-colors">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
