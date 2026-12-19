import React from 'react';

const Skills = () => {
  const linkClass =
    'font-medium text-[var(--accent)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--accent)]';

  const domains = [
    {
      name: 'Frontend Architecture',
      prose: (
        <>
          I build modular interfaces with{' '}
          <a href="#project-sprintx" className={linkClass}>
            React.js
          </a>
          ,{' '}
          <a href="#milestones" className={linkClass}>
            Tailwind CSS
          </a>
          , and{' '}
          <a href="#project-apiflow" className={linkClass}>
            Next.js / TypeScript
          </a>{' '}
          from Figma specifications. At Manasvi Tech Solution, splitting 10+ UI views into reusable components cut initial page load time by 20%.
        </>
      ),
    },
    {
      name: 'Backend Systems',
      prose: (
        <>
          I write REST services in{' '}
          <a href="#milestones" className={linkClass}>
            Spring Boot
          </a>{' '}
          and{' '}
          <a href="#milestones" className={linkClass}>
            Java 8+
          </a>{' '}
          at Terrasun Technologies, alongside{' '}
          <a href="#project-notarix" className={linkClass}>
            Node.js
          </a>
          ,{' '}
          <a href="#project-apiflow" className={linkClass}>
            Socket.io
          </a>
          , and{' '}
          <a href="#project-realestate" className={linkClass}>
            Django
          </a>{' '}
          for real-time collaboration and data APIs. For LLM workflows, I connect{' '}
          <a href="#project-sprintx" className={linkClass}>
            Gemini AI and LLaMA 3.3
          </a>{' '}
          to structured task pipelines.
        </>
      ),
    },
    {
      name: 'Data Management',
      prose: (
        <>
          I model relational schemas and tune slow queries in{' '}
          <a href="#milestones" className={linkClass}>
            PostgreSQL
          </a>
          , pair document storage in{' '}
          <a href="#project-mindmagic" className={linkClass}>
            MongoDB
          </a>
          , and use{' '}
          <a href="#project-apiflow" className={linkClass}>
            Redis
          </a>{' '}
          caching and{' '}
          <a href="#project-notarix" className={linkClass}>
            Solidity
          </a>{' '}
          audit hashes where integrity or low latency is required. Query refactoring at Terrasun improved system performance by 30%.
        </>
      ),
    },
  ];

  return (
    <section
      id="arsenal"
      className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-20 sm:pt-24 pb-16 sm:pb-20 border-b border-[var(--line)]"
    >
      <div className="mb-10">
        <h2 className="heading-section text-[var(--ink)] mb-3">
          Technical Arsenal
        </h2>
        <p className="text-body text-[var(--muted)] max-w-[65ch]">
          Every tool below is tied to shipped internships or production repositories—from Spring Boot query tuning to LLM task generation.
        </p>
      </div>

      <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
        {domains.map((domain) => (
          <div
            key={domain.name}
            className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 py-7"
          >
            <div className="lg:col-span-4">
              <h3 className="text-[19px] font-bold text-[var(--ink)]">
                {domain.name}
              </h3>
            </div>
            <div className="lg:col-span-8">
              <p className="text-body text-[var(--ink)] max-w-[66ch]">
                {domain.prose}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
