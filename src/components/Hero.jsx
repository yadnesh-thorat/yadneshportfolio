import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';
import GradientText from './ui/GradientText';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "Building AI-powered scalable systems";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, 70);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-[10%] left-[10%] w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" 
        />
        <motion.div 
          style={{ y: y1 }}
          className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[150px]" 
        />
        <div className="absolute top-[40%] right-[20%] w-72 h-72 bg-accent/10 rounded-full blur-[100px]" />
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ opacity }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-xs font-bold tracking-widest uppercase mb-8 text-primary/80 animate-bounce-slow">
            <Sparkles size={14} /> Available for New Opportunities
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
            <span className="block text-foreground/40 mb-2">I am</span>
            <GradientText className="block text-5xl sm:text-7xl md:text-9xl">
              Yadneshwar
            </GradientText>
            <span className="text-foreground">Thorat</span>
          </h1>

          <div className="h-12 mb-12">
            <p className="text-xl md:text-3xl font-medium text-muted font-heading">
              {text}<span className="inline-block w-1 h-8 bg-primary ml-1 animate-pulse" />
            </p>
          </div>

          <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Full-Stack Developer Specializing in <span className="text-foreground font-semibold">AI Platforms</span>, 
            <span className="text-foreground font-semibold"> Blockchain</span>, and <span className="text-foreground font-semibold">Scalable Architectures</span>.
            Turning complex problems into elegant production-ready solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="#projects" className="btn-primary min-w-[200px] group">
              Explore Projects 
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="btn-secondary min-w-[200px] group">
              Let's Connect
              <Mail size={18} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted/50">Scroll to Explore</span>
        <ChevronDown size={20} className="text-muted/30 animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;
