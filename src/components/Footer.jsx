import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--ground)] py-10">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-small text-[var(--muted)]">
          &copy; {new Date().getFullYear()} Yadneshwar Thorat. Pune, Maharashtra, India.
        </p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          <a
            href="#top"
            className="min-h-[44px] inline-flex items-center text-small font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
          >
            Back to top
          </a>
          <a
            href="https://github.com/yadnesh-thorat"
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] inline-flex items-center text-small font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/yadneshwar-thorat-5581a3259/"
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] inline-flex items-center text-small font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
          >
            LinkedIn
          </a>
          <a
            href="mailto:yadneshwarthorat@gmail.com"
            className="min-h-[44px] inline-flex items-center text-small font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
          >
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
