import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-20 border-t border-white/5 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-full max-w-4xl h-48 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="text-center md:text-left">
            <a href="#" className="inline-flex items-center gap-2 group mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                YT
              </div>
              <span className="text-2xl font-bold tracking-tight">Yadneshwar<span className="text-primary">.</span></span>
            </a>
            <p className="text-muted text-sm max-w-sm mx-auto md:mx-0">
              Passionate Full-Stack Developer focused on building high-performance, AI-driven applications and scalable systems.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-12 text-sm font-semibold">
            <div className="flex flex-col gap-4">
              <span className="text-foreground uppercase tracking-widest text-[10px]">Navigation</span>
              <a href="#about" className="text-muted hover:text-primary transition-colors">About</a>
              <a href="#skills" className="text-muted hover:text-primary transition-colors">Skills</a>
              <a href="#projects" className="text-muted hover:text-primary transition-colors">Projects</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-foreground uppercase tracking-widest text-[10px]">Connect</span>
              <a href="https://github.com/yadnesh-thorat" target="_blank" rel="noreferrer" className="text-muted hover:text-primary transition-colors inline-flex items-center gap-2"><Github size={14} /> GitHub</a>
              <a href="https://www.linkedin.com/in/yadneshwar-thorat-5581a3259/" target="_blank" rel="noreferrer" className="text-muted hover:text-primary transition-colors inline-flex items-center gap-2"><Linkedin size={14} /> LinkedIn</a>
              <a href="mailto:yadneshmathorat@gmail.com" className="text-muted hover:text-primary transition-colors inline-flex items-center gap-2"><Mail size={14} /> Email</a>
            </div>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-3 text-[10px] uppercase tracking-widest text-muted hover:text-foreground transition-all"
          >
            <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/5 transition-all">
              <ArrowUp size={18} className="group-hover:-translate-y-1 transition-transform" />
            </div>
            Back to top
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-xs text-muted/50 font-medium">
            &copy; {new Date().getFullYear()} Yadneshwar Thorat. Developed with Passion.
          </p>
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-tighter text-muted/30">
            <span>Built with React & Tailwind</span>
            <span>Premium UI v2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
