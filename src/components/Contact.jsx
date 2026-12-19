import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MessageSquare, MapPin, ExternalLink } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-bold text-green-500 mb-6 uppercase tracking-wider">
            <MessageSquare size={14} /> Get In Touch
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Let's Start a <GradientText>Conversation</GradientText>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            I'm currently open to full-time roles and high-impact freelance collaborations. 
            Reach out via the form below or through my professional networks.
          </p>
        </AnimatedSection>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <AnimatedSection delay={0.1} direction="left">
               <h3 className="text-2xl font-black mb-4">Contact Information</h3>
               <p className="text-muted mb-8 italic">"Available for remote-work or relocation to tech hubs."</p>
               
               <div className="space-y-6">
                 <a href="mailto:yadneshwarthorat@gmail.com" className="flex items-center gap-6 group">
                   <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/5 transition-all">
                     <Mail size={24} className="text-primary" />
                   </div>
                   <div>
                     <div className="text-[10px] uppercase tracking-widest text-muted font-black">Direct Email</div>
                     <div className="text-lg font-bold group-hover:text-primary transition-colors">yadneshwarthorat@gmail.com</div>
                   </div>
                 </a>
                 
                 <div className="flex items-center gap-6 group">
                   <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-secondary/50 group-hover:bg-secondary/5 transition-all">
                     <MapPin size={24} className="text-secondary" />
                   </div>
                   <div>
                     <div className="text-[10px] uppercase tracking-widest text-muted font-black">Location</div>
                     <div className="text-lg font-bold group-hover:text-secondary transition-colors">Pune, Maharashtra, India</div>
                   </div>
                 </div>
               </div>
               
               <div className="pt-10 flex gap-4">
                 <a href="https://github.com/yadnesh-thorat" target="_blank" rel="noreferrer" className="flex-1 p-6 glass rounded-3xl border border-white/5 hover:border-primary/30 hover:bg-white/10 transition-all text-center group">
                   <Github size={32} className="mx-auto mb-4 text-muted group-hover:text-foreground group-hover:scale-110 transition-all" />
                   <div className="text-xs font-black uppercase tracking-widest">GitHub</div>
                 </a>
                 <a href="https://www.linkedin.com/in/yadneshwar-thorat-5581a3259/" target="_blank" rel="noreferrer" className="flex-1 p-6 glass rounded-3xl border border-white/5 hover:border-secondary/30 hover:bg-white/10 transition-all text-center group">
                   <Linkedin size={32} className="mx-auto mb-4 text-muted group-hover:text-foreground group-hover:scale-110 transition-all" />
                   <div className="text-xs font-black uppercase tracking-widest">LinkedIn</div>
                 </a>
               </div>
            </AnimatedSection>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.2} direction="right">
              <GlassCard className="p-8 md:p-12 bg-white/[0.03] border-white/10 rounded-[2.5rem]">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-2">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="Yadneshwar Thorat" 
                        className="w-full p-4 bg-white/70 border border-black/10 rounded-2xl focus:border-primary/50 outline-none transition-all placeholder:text-muted/60 text-foreground font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-2">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="hello@example.com" 
                        className="w-full p-4 bg-white/70 border border-black/10 rounded-2xl focus:border-primary/50 outline-none transition-all placeholder:text-muted/60 text-foreground font-medium"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-2">Inquiry Type</label>
                    <select className="w-full p-4 bg-white/70 border border-black/10 rounded-2xl focus:border-primary/50 outline-none transition-all text-foreground font-medium appearance-none cursor-pointer">
                      <option>Full-Time Opportunity</option>
                      <option>Freelance Project</option>
                      <option>Technical Consultation</option>
                      <option>Other / General</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-2">Your Message</label>
                    <textarea 
                      placeholder="Tell me about your project or opportunity..." 
                      rows="5"
                      className="w-full p-4 bg-white/70 border border-black/10 rounded-2xl focus:border-primary/50 outline-none transition-all placeholder:text-muted/60 text-foreground font-medium resize-none"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="btn-primary w-full py-5 rounded-2xl group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3 font-black uppercase tracking-widest text-sm text-black">
                      Send Secure Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                  </button>
                  
                  <p className="text-center text-[10px] text-muted/30 uppercase tracking-[0.2em] pt-4">
                    Typically responds within 24 hours
                  </p>
                </form>
              </GlassCard>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
