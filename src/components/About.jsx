import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Database, Globe, Zap, Target, BookOpen } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';

const About = () => {
  const stats = [
    { label: 'Specialization', value: 'Full-Stack', icon: <Code className="text-primary" size={20} /> },
    { label: 'Internships', value: '2 Completed', icon: <Zap className="text-secondary" size={20} /> },
    { label: 'Expertise', value: 'AI & APIs', icon: <Target className="text-accent" size={20} /> },
    { label: 'Certifications', value: 'IBM AI', icon: <BookOpen className="text-green-400" size={20} /> },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-6">
               <User size={14} /> My Story
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              Bridging the gap between <GradientText>ideas</GradientText> and <GradientText>scalable</GradientText> reality.
            </h2>
            
            <div className="space-y-6 text-muted text-lg leading-relaxed">
              <p>
                I am <span className="text-foreground font-semibold">Yadneshwar Thorat</span>, a Full-Stack Developer driven by the challenge of building complex, high-performance systems. My journey is defined by a relentless pursuit of efficiency and innovation.
              </p>
              <p>
                With hands-on experience in <span className="text-foreground font-semibold">AI platform development</span> and <span className="text-foreground font-semibold">API optimization</span>, I specialize in creating software that doesn't just work, but thrives under production-level loads.
              </p>
              <p>
                Currently, I am making real-world impact as a Software Developer Intern at <span className="text-primary font-bold">Terrasun Technologies</span>, where I optimize Spring Boot APIs and architect scalable backend systems.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-2 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center shadow-lg border border-white/5">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted/50 font-bold">{stat.label}</div>
                    <div className="text-sm font-bold text-foreground">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative z-10 p-2 rounded-[2.5rem] bg-gradient-to-br from-white/10 to-white/5 border border-white/10 shadow-3xl">
              <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-background flex items-center justify-center group">
                {/* Decorative Elements */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-50" />
                
                {/* Central Icon / Profile Placeholder */}
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary to-secondary p-1 rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <div className="w-full h-full rounded-[1.4rem] bg-background flex items-center justify-center italic font-black text-6xl text-foreground select-none">
                      YT
                    </div>
                  </div>
                  <div className="text-2xl font-black tracking-tighter text-foreground/50">YADNESHWAR</div>
                </div>

                {/* Floating Badges */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-12 left-12 p-3 glass rounded-2xl border border-primary/20 shadow-xl"
                >
                  <Code className="text-primary" size={24} />
                </motion.div>
                
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-12 right-12 p-3 glass rounded-2xl border border-secondary/20 shadow-xl"
                >
                  <Database className="text-secondary" size={24} />
                </motion.div>
                
                <div className="absolute inset-x-8 bottom-8 glass p-6 rounded-2xl border border-white/10 backdrop-blur-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 border border-green-500/20">
                      <Zap size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-muted uppercase tracking-widest">Impact Status</div>
                      <div className="text-sm font-bold text-foreground">Actively Developing & Shipping</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/20 blur-[150px] scale-110" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
