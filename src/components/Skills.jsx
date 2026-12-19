import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Settings, Globe, Brain, Cpu, Terminal, Layers } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Architecture',
      icon: <Globe size={24} className="text-primary" />,
      skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
      color: 'from-blue-500/20 to-cyan-500/20'
    },
    {
      title: 'Backend Systems',
      icon: <Server size={24} className="text-secondary" />,
      skills: ['Node.js', 'Spring Boot', 'Express.js', 'Java 8+', 'REST APIs'],
      color: 'from-purple-500/20 to-pink-500/20'
    },
    {
      title: 'Data Management',
      icon: <Database size={24} className="text-accent" />,
      skills: ['PostgreSQL', 'MongoDB', 'Redis', 'SQL Optimization'],
      color: 'from-indigo-500/20 to-purple-500/20'
    },
    {
      title: 'AI & Machine Learning',
      icon: <Brain size={24} className="text-green-400" />,
      skills: ['Gemini AI', 'LLaMA 3.3', 'Prompt Engineering', 'AI Agents'],
      color: 'from-green-500/20 to-emerald-500/20'
    },
    {
      title: 'DevOps & Tools',
      icon: <Settings size={24} className="text-orange-400" />,
      skills: ['Docker', 'Git/GitHub', 'Jira', 'Postman', 'Vercel/Render'],
      color: 'from-orange-500/20 to-red-500/20'
    },
    {
      title: 'Core Foundations',
      icon: <Layers size={24} className="text-emerald-400" />,
      skills: ['Data Structures', 'Algorithms', 'OOP Design', 'SDLC'],
      color: 'from-teal-500/20 to-green-500/20'
    },
  ];

  return (
    <section id="skills" className="py-32 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-bold text-accent mb-6 uppercase tracking-wider">
            <Cpu size={14} /> My Tech Stack
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Technical <GradientText>Arsenal</GradientText>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            I leverage a modern toolset to build high-performance applications that are scalable, 
            secure, and deliver exceptional user experiences.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <AnimatedSection 
              key={category.title} 
              delay={index * 0.1}
              className="h-full"
            >
              <GlassCard className="h-full p-8 flex flex-col hover:border-white/20 transition-all duration-500">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 border border-white/5 shadow-inner`}>
                  {category.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-xs font-semibold text-muted/80 hover:bg-white/10 hover:text-foreground transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
        
        {/* Experience Fast-Fact */}
        <AnimatedSection delay={0.6} className="mt-20">
          <div className="p-8 glass rounded-[2rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors" />
            
            <div className="flex items-center gap-6 relative z-10 text-center md:text-left">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary border border-primary/20">
                <Terminal size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold">Continuous Mastery</h4>
                <p className="text-muted text-sm max-w-sm">
                  Deepening my expertise in AI architectural patterns and large-scale microservices optimization.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 relative z-10 w-full md:w-auto">
              <a href="#projects" className="btn-primary w-full md:w-auto px-10 text-sm">
                See it in Action
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Skills;
