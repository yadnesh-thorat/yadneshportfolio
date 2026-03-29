import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Code2, Bot, ShieldCheck, Sparkles, Layout, Database, Globe, FileJson, Home } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      title: 'SprintX AI',
      category: 'AI / Full-Stack',
      description: 'An AI-driven Agile management platform that automates SRS analysis. It generates Epics, User Stories, and Tasks with 90% accuracy using LLMs.',
      tags: ['React', 'Node.js', 'Gemini AI', 'LLaMA 3.3', 'PostgreSQL'],
      icon: <Bot className="text-secondary" size={32} />,
      link: 'https://sprint-ai-fz2x.onrender.com/board',
      github: 'https://github.com/yadnesh-thorat/Sprint-AI',
      color: 'from-pink-500/20 to-rose-500/20',
      impact: 'Reduces sprint planning time by 60%'
    },
    {
      title: 'Notarix',
      category: 'Blockchain / Security',
      description: 'Secure platform for document verification and notarization. Uses blockchain hashing for immutable audit trails and role-based access control.',
      tags: ['React.js', 'Ethereum', 'Node.js', 'Solidity', 'PostgreSQL'],
      icon: <ShieldCheck className="text-primary" size={32} />,
      link: 'https://notarix.onrender.com/',
      github: 'https://github.com/yadnesh-thorat/Notarix',
      color: 'from-blue-500/20 to-indigo-500/20',
      impact: 'End-to-end document integrity'
    },
    {
      title: 'MindMagic',
      category: 'AI / Wellness',
      description: 'Wellness ecosystem featuring a real-time AI chatbot and a "Soul Journal". Focused on sentiment analysis and mood tracking for mental health.',
      tags: ['React', 'Node.js', 'OpenAI', 'Tailwind', 'MongoDB'],
      icon: <Sparkles className="text-accent" size={32} />,
      link: '#',
      github: 'https://github.com/yadnesh-thorat/mindmagic_chatbot',
      color: 'from-purple-500/20 to-accent/20',
      impact: 'Real-time empathetic interaction'
    },
    {
      title: 'APIFlow Docs',
      category: 'Full-Stack / API',
      description: 'A real-time collaborative API documentation platform—combining Google Docs collaboration with Swagger documentation and Postman testing.',
      tags: ['React', 'Node.js', 'Socket.io', 'CRDT', 'OpenAPI'],
      icon: <FileJson className="text-emerald-400" size={32} />,
      link: 'https://api-xckc.onrender.com/dashboard',
      github: 'https://github.com/yadnesh-thorat/api',
      color: 'from-emerald-500/20 to-teal-500/20',
      impact: 'Syncs live documentation across teams'
    },
    {
      title: 'Real Estate Analysis Chatbot',
      category: 'Full-Stack / Django',
      description: 'A fully interactive chatbot built for SigmaValue. It analyzes Excel-based real estate data, provides visual trends, and generates natural language insights.',
      tags: ['React', 'Django', 'Excel Analysis', 'Data Visualization', 'Chat UI'],
      icon: <Home className="text-orange-400" size={32} />,
      link: 'https://realestate-chat-frontend.vercel.app/',
      github: 'https://github.com/yadnesh-thorat/real_estate_chatbot',
      color: 'from-orange-500/20 to-amber-500/20',
      impact: 'Automates property data insights'
    },
  ];

  const categories = ['All', 'AI / Full-Stack', 'Blockchain / Security', 'AI / Wellness', 'Full-Stack / API', 'Full-Stack / Django'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-32 relative overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.1),transparent_60%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-xs font-bold text-secondary mb-6 uppercase tracking-wider">
            <Layout size={14} /> Portfolio
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Featured <GradientText>Innovations</GradientText>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            A collection of production-ready systems integrating AI, Blockchain, and modern Full-Stack architectures.
          </p>
        </AnimatedSection>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border ${
                filter === cat 
                  ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105' 
                  : 'bg-white/5 border-white/10 text-muted hover:border-white/20 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard className="h-full flex flex-col overflow-hidden group">
                  {/* Project Preview Area */}
                  <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30" />
                    <div className="p-6 bg-background rounded-3xl shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 relative z-10">
                      {project.icon}
                    </div>
                    <div className="absolute top-4 right-4 flex gap-2">
                       <a href={project.github} className="p-2 glass rounded-full hover:bg-white/20 transition-colors">
                        <Github size={16} />
                      </a>
                      <a href={project.link} className="p-2 glass rounded-full hover:bg-white/20 transition-colors">
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="mb-4">
                      <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">
                        {project.category}
                      </div>
                      <h3 className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    
                    <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-green-400 bg-green-400/5 px-3 py-1.5 rounded-lg border border-green-400/10 w-fit">
                        <Sparkles size={12} /> {project.impact}
                      </div>
                      
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span key={tag} className="text-[9px] font-black uppercase tracking-tighter px-2 py-0.5 bg-white/5 rounded border border-white/5 text-muted/60">
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="text-[9px] font-black text-primary">+{project.tags.length - 4} More</span>
                        )}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <AnimatedSection delay={0.4} className="mt-20 text-center">
           <div className="inline-block p-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent">
             <div className="px-8 py-4 rounded-full bg-background hover:bg-transparent transition-colors duration-300">
               <a href="https://github.com/yadnesh-thorat" target="_blank" rel="noreferrer" className="flex items-center gap-3 font-bold text-foreground uppercase tracking-widest text-xs">
                 <Github size={18} /> View Entire Portfolio on GitHub
               </a>
             </div>
           </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Projects;
