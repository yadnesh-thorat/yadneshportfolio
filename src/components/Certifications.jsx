import React from 'react';

const Certifications = () => {
  const certifications = [
    {
      title: 'AI & Machine Learning Full Course',
      issuer: 'IBM SkillsBuild',
      date: '2025',
      level: 'Advanced',
    },
    {
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM SkillsBuild',
      date: '2025',
      level: 'Academic',
    },
    {
      title: 'JavaScript Essential Training',
      issuer: 'LinkedIn Learning',
      date: '2024',
      level: 'Core',
    },
  ];

  return (
    <section
      id="certifications"
      className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-20 sm:pt-24 pb-16 sm:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <h2 className="heading-section text-[var(--ink)] mb-3">
            Certifications
          </h2>
          <p className="text-body text-[var(--muted)]">
            Verified coursework in AI systems and JavaScript fundamentals.
          </p>
        </div>

        <ul className="lg:col-span-8 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {certifications.map((cert) => (
            <li
              key={cert.title}
              className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
            >
              <div>
                <h3 className="text-[18px] font-bold text-[var(--ink)]">
                  {cert.title}
                </h3>
                <p className="text-small text-[var(--muted)]">
                  {cert.issuer} · {cert.level}
                </p>
              </div>
              <span className="text-small font-medium tabular-nums text-[var(--muted)] shrink-0">
                {cert.date}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Certifications;
