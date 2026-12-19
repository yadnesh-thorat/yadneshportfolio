import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Arsenal', href: '#arsenal' },
    { name: 'Milestones', href: '#milestones' },
    { name: 'Innovations', href: '#innovations' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(234,238,244,0.92)] backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1200px] items-center justify-between px-5 sm:px-8 h-16"
      >
        <a
          href="#top"
          className="inline-flex items-center gap-3 min-h-[44px] pr-2 rounded-[6px]"
          aria-label="Yadneshwar Thorat, back to top"
        >
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-white text-sm font-bold tracking-tight"
            style={{ backgroundColor: 'var(--logo-violet)' }}
          >
            YT
          </span>
          <span className="text-[16px] font-bold tracking-tight text-[var(--ink)]">
            Yadneshwar Thorat
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="min-h-[44px] px-3.5 inline-flex items-center text-[14px] font-medium text-[var(--muted)] hover:text-[var(--ink)] rounded-[6px] transition-[color] duration-150"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/yadnesh-thorat"
            target="_blank"
            rel="noreferrer"
            className="ml-2 min-h-[44px] px-3.5 inline-flex items-center text-[14px] font-medium text-[var(--accent)] hover:underline rounded-[6px]"
          >
            GitHub
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[6px] text-[var(--ink)] border border-[var(--line)] bg-[var(--surface)]"
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-[var(--line)] bg-[var(--surface)] px-5 py-3 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="min-h-[44px] px-3 flex items-center text-[16px] font-medium text-[var(--ink)] rounded-[6px] hover:bg-[var(--ground)]"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/yadnesh-thorat"
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsOpen(false)}
            className="min-h-[44px] px-3 flex items-center text-[16px] font-medium text-[var(--accent)] rounded-[6px]"
          >
            GitHub
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
