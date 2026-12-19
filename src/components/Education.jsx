import React from 'react';

const Education = () => {
  const education = [
    {
      degree: 'B.E. Information Technology',
      institution: 'JSPM Bhivarabai Sawant Institute of Technology And Research, Wagholi Pune',
      period: '2022 – 2026',
      score: '8.70 CGPA',
    },
    {
      degree: 'Higher Secondary (Science)',
      institution: 'Dr. Chandrabhanu Sonvane Junior College, Latur',
      period: '2022',
      score: '77.50%',
    },
    {
      degree: 'SSC (10th Standard)',
      institution: 'Shri Mukteshwar Vidyalaya, Ausa',
      period: '2020',
      score: '88.40%',
    },
  ];

  return (
    <section
      id="education"
      className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-20 sm:pt-24 pb-16 sm:pb-20 border-b border-[var(--line)]"
    >
      <h2 className="heading-section text-[var(--ink)] mb-8">
        Academic Backbone
      </h2>

      <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
        {education.map((edu) => (
          <div
            key={edu.degree}
            className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-5 items-baseline"
          >
            <div className="md:col-span-4 text-[18px] font-bold text-[var(--ink)]">
              {edu.degree}
            </div>
            <div className="md:col-span-5 text-body text-[var(--muted)]">
              {edu.institution}
            </div>
            <div className="md:col-span-1 text-small tabular-nums text-[var(--muted)]">
              {edu.period}
            </div>
            <div className="md:col-span-2 md:text-right text-[16px] font-semibold tabular-nums text-[var(--ink)]">
              {edu.score}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
