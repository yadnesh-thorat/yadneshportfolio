import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight, Star } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';

const Experience = () => {
  const experiences = [
    {
      company: 'Terrasun Technologies',
      location: 'Pune',
      role: 'Software Developer Intern',
      period: 'Feb 2026 – Present',
      description: 'Optimizing and scaling backend infrastructure for production-grade AI applications.',
      points: [
        'Architected and shipped REST API features using Spring Boot within a high-velocity Agile environment.',
        'Improved system performance by 30% through advanced database query optimization and API refactoring.',
        'Spearheaded version control best practices using Git/GitHub, ensuring seamless team collaboration.',
        'Actively participating in architectural reviews and production deployment strategies.'
      ],
      tags: ['Spring Boot', 'Java', 'PostgreSQL', 'Agile', 'API Optimization'],
      isCurrent: true
    },
    {
      company: 'Manasvi Tech Solution',
      location: 'Pune',
      role: 'Frontend Developer Intern',
      period: 'Jan 2025 – Mar 2025',
      description: 'Building modern, responsive user interfaces for complex web ecosystems.',
      points: [
        'Engineered 10+ high-performance, reusable React components using a modular architecture approach.',
        'Translated complex Figma designs into pixel-perfect, responsive UIs with Tailwind CSS.',
        'Integrated frontend layers with backend REST APIs, ensuring robust data flow and state management.',
        'Optimized frontend assets resulting in a 20% faster initial page load time.'
      ],
      tags: ['React.js', 'Tailwind CSS', 'Figma', 'JavaScript', 'REST Integration'],
      isCurrent: false
    },
  ];

  return (
    <section id="experience" className="py-32 relative overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-6 uppercase tracking-wider">
            <Briefcase size={14} /> Journey
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Work <GradientText>Milestones</GradientText>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            My professional career path focusing on high-impact internships and production-level software contributions.
          </p>
        </AnimatedSection>
        
        <div className="max-w-5xl mx-auto">
          {experiences.map((exp, index) => (
            <AnimatedSection 
              key={index} 
              delay={index * 0.2}
              className="relative pl-12 pb-16 last:pb-0 group"
            >
              {/* Vertical Line */}
              <div className="absolute left-[1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 via-white/5 to-transparent group-last:bg-gradient-to-b group-last:from-primary/50 group-last:to-transparent" />
              
              {/* Timeline Indicator */}
              <div className={`absolute left-[-11px] top-0 w-6 h-6 rounded-full flex items-center justify-center border-4 border-background transition-all duration-500 ${exp.isCurrent ? 'bg-primary shadow-[0_0_15px_rgba(99,102,241,0.5)] scale-125' : 'bg-white/10 group-hover:bg-primary/50'}`}>
                {exp.isCurrent && <Star size={10} className="text-white animate-pulse" />}
              </div>
              
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-1/3">
                  <div className="sticky top-24">
                    <div className="text-sm font-black text-primary uppercase tracking-[0.2em] mb-2">{exp.period}</div>
                    <h3 className="text-2xl font-black text-foreground mb-2">{exp.company}</h3>
                    <div className="flex items-center gap-2 text-muted text-sm font-medium">
                      <MapPin size={14} className="text-primary/50" /> {exp.location}
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-2/3">
                  <GlassCard className="p-8 hover:bg-foreground/[0.07] hover:border-foreground/20">
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{exp.role}</h4>
                      {exp.isCurrent && (
                        <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest border border-green-500/20">
                          Active
                        </span>
                      )}
                    </div>
                    
                    <p className="text-foreground/70 font-medium mb-6 italic border-l-2 border-primary/30 pl-4">
                      "{exp.description}"
                    </p>
                    
                    <ul className="space-y-4 mb-8">
                      {exp.points.map((point, i) => (
                        <li key={i} className="flex gap-4 text-muted text-sm leading-relaxed group/item">
                          <ChevronRight size={16} className="text-primary mt-0.5 shrink-0 group-hover/item:translate-x-1 transition-transform" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-foreground/5">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-foreground/5 rounded border border-foreground/5 text-muted hover:text-foreground hover:border-primary/30 transition-all">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
