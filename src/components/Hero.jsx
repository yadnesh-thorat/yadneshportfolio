import React, { useState } from 'react';

const workIndexItems = [
  {
    id: 'terrasun',
    year: '2026',
    title: 'Terrasun Technologies',
    role: 'Spring Boot APIs, 30% query gain',
    summary:
      'Software Developer Intern in Pune (Feb 2026 – Present). Refactored REST endpoints and optimized database queries for production AI services.',
    href: '#milestones',
    linkLabel: 'See work milestone',
    photoNote: 'Photo needed: Uncropped IDE/API benchmark or Terrasun workspace',
  },
  {
    id: 'sprintx',
    year: '2025',
    title: 'SprintX AI',
    role: 'LLM sprint planner, 60% faster planning',
    summary:
      'Automates SRS analysis into Epics, User Stories, and Tasks with 90% accuracy using Gemini AI, LLaMA 3.3, React, Node.js, and PostgreSQL.',
    href: 'https://sprint-ai-fz2x.onrender.com/board',
    external: true,
    linkLabel: 'Open SprintX AI board',
    photoNote: 'Screenshot needed: SprintX AI live Kanban board',
  },
  {
    id: 'notarix',
    year: '2025',
    title: 'Notarix',
    role: 'Ethereum & Solidity document notarization',
    summary:
      'Immutable document verification with blockchain hashing and role-based access control using React, Node.js, Solidity, and PostgreSQL.',
    href: 'https://notarix.onrender.com/',
    external: true,
    linkLabel: 'Open Notarix',
    photoNote: 'Screenshot needed: Notarix document verification screen',
  },
  {
    id: 'manasvi',
    year: '2025',
    title: 'Manasvi Tech Solution',
    role: '10+ React modules, 20% faster load',
    summary:
      'Frontend Developer Intern in Pune (Jan 2025 – Mar 2025). Translated Figma specs into modular React and Tailwind CSS components.',
    href: '#milestones',
    linkLabel: 'See work milestone',
    photoNote: 'Screenshot needed: Manasvi UI module or Figma-to-React diff',
  },
  {
    id: 'apiflow',
    year: '2025',
    title: 'APIFlow Docs',
    role: 'CRDT real-time API workspace',
    summary:
      'Collaborative OpenAPI documentation and live testing workspace built with React, Node.js, Socket.io, and CRDTs.',
    href: 'https://api-xckc.onrender.com/dashboard',
    external: true,
    linkLabel: 'Open APIFlow Docs',
    photoNote: 'Screenshot needed: APIFlow Docs collaborative editor',
  },
];

const Hero = () => {
  const [activeId, setActiveId] = useState(workIndexItems[0].id);
  const activeItem =
    workIndexItems.find((item) => item.id === activeId) || workIndexItems[0];

  return (
    <section
      id="top"
      className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20 border-b border-[var(--line)]"
    >
      {/* Headline & Primary Action */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-10 sm:mb-12">
        <div className="lg:col-span-8">
          <h1 className="headline-hero text-[var(--ink)]">
            Yadneshwar Thorat builds Spring Boot and AI systems.
          </h1>
        </div>
        <div className="lg:col-span-4 flex flex-col items-start gap-4">
          <p className="text-body text-[var(--muted)]">
            Full-Stack Developer in Pune. Optimizing backend APIs at Terrasun Technologies and shipping LLM and React products.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-accent">
              Contact Yadneshwar
            </a>
            <a href="#innovations" className="btn-outline">
              View projects
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Work Index (12-column split) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--line)] text-small text-[var(--muted)]">
            <span>Selected Work Index</span>
            <span className="tabular-nums">2025 – 2026</span>
          </div>

          <ul className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
            {workIndexItems.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isSelected}
                    className={`w-full min-h-[52px] py-3.5 px-3 -mx-3 rounded-[6px] grid grid-cols-12 gap-2 items-center text-left transition-[background-color,color] duration-150 ${
                      isSelected
                        ? 'bg-[var(--surface)] text-[var(--ink)]'
                        : 'text-[var(--ink)] hover:bg-[var(--surface)]/60'
                    }`}
                  >
                    <span className="col-span-2 sm:col-span-2 text-small tabular-nums text-[var(--muted)]">
                      {item.year}
                    </span>
                    <span
                      className={`col-span-5 sm:col-span-4 text-[16px] font-semibold ${
                        isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="col-span-5 sm:col-span-6 text-small text-[var(--muted)] truncate">
                      {item.role}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Preview Frame beside the index */}
        <div className="lg:col-span-5">
          <div
            key={activeItem.id}
            className="surface-box p-5 index-preview-enter"
            aria-live="polite"
          >
            <div className="aspect-[16/10] w-full rounded-[6px] border border-dashed border-[var(--line)] bg-[var(--ground)] flex items-center justify-center p-6 text-center mb-4">
              <p className="text-small text-[var(--muted)] max-w-[30ch]">
                {activeItem.photoNote}
              </p>
            </div>

            <div className="flex items-baseline justify-between gap-4 mb-2">
              <h2 className="text-[20px] font-bold text-[var(--ink)]">
                {activeItem.title}
              </h2>
              <span className="text-small tabular-nums text-[var(--muted)]">
                {activeItem.year}
              </span>
            </div>

            <p className="text-small text-[var(--muted)] mb-4">
              {activeItem.summary}
            </p>

            <a
              href={activeItem.href}
              target={activeItem.external ? '_blank' : undefined}
              rel={activeItem.external ? 'noreferrer' : undefined}
              className="inline-flex items-center min-h-[44px] text-[15px] font-semibold text-[var(--accent)] hover:underline"
            >
              {activeItem.linkLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
