import React from 'react';

const Experience = () => {
  const experiences = [
    {
      period: 'Feb 2026 – Present',
      company: 'Terrasun Technologies',
      location: 'Pune',
      role: 'Software Developer Intern',
      points: [
        'Shipped Spring Boot REST API features for production AI applications.',
        'Improved system performance by 30% via database query optimization and API refactoring.',
        'Maintained Git/GitHub branch reviews and release checks [Gap: confirm team size or PR volume].',
      ],
    },
    {
      period: 'Jan 2025 – Mar 2025',
      company: 'Manasvi Tech Solution',
      location: 'Pune',
      role: 'Frontend Developer Intern',
      points: [
        'Built 10+ modular React components from Figma designs using Tailwind CSS.',
        'Connected frontend state to backend REST APIs and cut initial page load time by 20%.',
      ],
    },
  ];

  return (
    <section
      id="milestones"
      className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-20 sm:pt-24 pb-16 sm:pb-20 border-b border-[var(--line)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
        {/* Left 4 columns: Heading */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <h2 className="heading-section text-[var(--ink)] mb-3">
            Work Milestones
          </h2>
          <p className="text-body text-[var(--muted)]">
            Two internships in Pune shipping backend APIs and React interfaces.
          </p>
        </div>

        {/* Right 7 columns: Timeline at 60-70 chars per line */}
        <div className="lg:col-span-7 lg:col-start-6 space-y-10">
          {experiences.map((exp) => (
            <article
              key={exp.company}
              className="surface-box p-6 sm:p-8"
            >
              <div className="text-[22px] sm:text-[26px] font-bold tracking-tight tabular-nums text-[var(--ink)] mb-2">
                {exp.period}
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[var(--line)]">
                <div>
                  <h3 className="text-[19px] font-bold text-[var(--ink)]">
                    {exp.company}
                  </h3>
                  <div className="text-small text-[var(--muted)]">
                    {exp.role}
                  </div>
                </div>
                <span className="text-small text-[var(--muted)]">
                  {exp.location}
                </span>
              </div>

              <ul className="space-y-3 max-w-[65ch]">
                {exp.points.map((point, idx) => (
                  <li
                    key={idx}
                    className="text-body text-[var(--ink)] pl-4 border-l-2 border-[var(--line)]"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
