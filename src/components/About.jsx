import React from 'react';
import { User, Code, Database, Zap, Target, BookOpen } from 'lucide-react';
import AnimatedSection from './ui/AnimatedSection';
import GradientText from './ui/GradientText';

const About = () => {
  const stats = [
    { label: 'Specialization', value: 'Full-Stack', icon: <Code className="text-primary" size={18} aria-hidden="true" /> },
    { label: 'Internships', value: '2 Completed', icon: <Zap className="text-secondary" size={18} aria-hidden="true" /> },
    { label: 'Expertise', value: 'AI & APIs', icon: <Target className="text-primary" size={18} aria-hidden="true" /> },
    { label: 'Certifications', value: 'IBM AI', icon: <BookOpen className="text-[var(--color-success)]" size={18} aria-hidden="true" /> },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-5">
              <User size={14} aria-hidden="true" /> My Story
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-[1.12]">
              Bridging the gap between <GradientText>ideas</GradientText> and{' '}
              <GradientText>scalable</GradientText> reality.
            </h2>

            <div className="space-y-4 text-muted text-base sm:text-lg leading-relaxed">
              <p>
                I am <span className="text-foreground font-semibold">Yadneshwar Thorat</span>, a
                Full-Stack Developer driven by the challenge of building reliable, high-performance
                systems.
              </p>
              <p>
                With hands-on experience in{' '}
                <span className="text-foreground font-semibold">AI platform development</span> and{' '}
                <span className="text-foreground font-semibold">API optimization</span>, I craft
                software that stays fast, maintainable, and resilient under production loads.
              </p>
              <p>
                Currently, I am contributing as a Software Developer Intern at{' '}
                <span className="text-primary font-semibold">Terrasun Technologies</span>, where I
                optimize Spring Boot APIs and architect scalable backend services.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-2.5 p-4 rounded-2xl glass"
                >
                  <div className="w-9 h-9 rounded-xl bg-[var(--color-pill-bg)] flex items-center justify-center border border-separator">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-muted">{stat.label}</div>
                    <div className="text-sm font-semibold text-foreground">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden">
              <div className="aspect-square max-h-[420px] w-full rounded-2xl bg-[var(--color-surface)] border border-separator flex flex-col items-center justify-between p-6 sm:p-8 relative overflow-hidden">
                <div className="w-full flex items-center justify-between text-xs font-medium text-muted">
                  <span className="inline-flex items-center gap-2">
                    <Code size={15} className="text-primary" aria-hidden="true" />
                    Full-Stack Engineer
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Database size={15} className="text-secondary" aria-hidden="true" />
                    Pune, India
                  </span>
                </div>

                <div className="flex flex-col items-center gap-4 my-auto">
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-primary to-secondary p-[2px] shadow-md">
                    <div className="w-full h-full rounded-[1.4rem] bg-background flex items-center justify-center font-bold text-5xl tracking-tight text-foreground select-none">
                      YT
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-foreground">Yadneshwar Thorat</div>
                    <div className="text-sm text-muted">AI &amp; Backend Systems</div>
                  </div>
                </div>

                <div className="w-full glass p-4 rounded-2xl flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-success)]/15 flex items-center justify-center text-[var(--color-success)] shrink-0">
                    <Zap size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-muted">Current Focus</div>
                    <div className="text-sm font-semibold text-foreground">
                      Actively Developing &amp; Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
