import React from 'react';

const Projects = () => {
  return (
    <section
      id="innovations"
      className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-20 sm:pt-24 pb-16 sm:pb-20 border-b border-[var(--line)]"
    >
      {/* Heading + strongest line given the most room */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        <div className="lg:col-span-4">
          <h2 className="heading-section text-[var(--ink)]">
            Featured Innovations
          </h2>
        </div>
        <div className="lg:col-span-8">
          <p className="text-[20px] sm:text-[22px] leading-[1.4] text-[var(--ink)] max-w-[58ch]">
            A collection of production-ready systems integrating AI, Blockchain, and modern Full-Stack architectures.
          </p>
        </div>
      </div>

      {/* Asymmetric Primary Row: SprintX AI (2/3 width = 8 cols) + Notarix & MindMagic (1/3 = 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-10">
        <article
          id="project-sprintx"
          className="lg:col-span-8 surface-box p-6 sm:p-8"
        >
          <div className="aspect-[16/10] w-full rounded-[6px] border border-dashed border-[var(--line)] bg-[var(--ground)] flex items-center justify-center p-6 text-center mb-6">
            <p className="text-small text-[var(--muted)] max-w-[36ch]">
              Screenshot needed: SprintX AI Kanban board showing generated Epics and User Stories
            </p>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
            <h3 className="text-[24px] font-bold text-[var(--ink)]">
              SprintX AI
            </h3>
            <span className="text-small font-medium text-[var(--muted)]">
              AI / Full-Stack · React, Node.js, Gemini AI, LLaMA 3.3, PostgreSQL
            </span>
          </div>

          <p className="text-body text-[var(--ink)] max-w-[64ch] mb-4">
            Automates SRS document analysis into Epics, User Stories, and Tasks with 90% accuracy using LLMs, reducing sprint planning time by 60%.{' '}
            <span className="text-[var(--muted)]">
              [Gap: confirm team/user count or who can verify the 60% metric.]
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <a
              href="https://sprint-ai-fz2x.onrender.com/board"
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-[15px] font-semibold text-[var(--accent)] hover:underline"
            >
              Open live board
            </a>
            <a
              href="https://github.com/yadnesh-thorat/Sprint-AI"
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-[15px] font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
            >
              GitHub repository
            </a>
          </div>
        </article>

        {/* Plain list beside SprintX AI */}
        <div className="lg:col-span-4 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          <article id="project-notarix" className="py-6">
            <h3 className="text-[20px] font-bold text-[var(--ink)] mb-1">
              Notarix
            </h3>
            <p className="text-body text-[var(--muted)] mb-2">
              Ethereum and Solidity document notarization with role-based access control.
            </p>
            <p className="text-small font-medium text-[var(--ink)] mb-3">
              Fact: Immutable blockchain hash audit trails on PostgreSQL.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://notarix.onrender.com/"
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center text-[14px] font-semibold text-[var(--accent)] hover:underline"
              >
                Live app
              </a>
              <a
                href="https://github.com/yadnesh-thorat/Notarix"
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center text-[14px] font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
              >
                GitHub
              </a>
            </div>
          </article>

          <article id="project-mindmagic" className="py-6">
            <h3 className="text-[20px] font-bold text-[var(--ink)] mb-1">
              MindMagic
            </h3>
            <p className="text-body text-[var(--muted)] mb-2">
              Mental health chatbot and Soul Journal using OpenAI and MongoDB.
            </p>
            <p className="text-small font-medium text-[var(--ink)] mb-3">
              Fact: Real-time sentiment analysis and mood tracking.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/yadnesh-thorat/mindmagic_chatbot"
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center text-[14px] font-semibold text-[var(--accent)] hover:underline"
              >
                GitHub repository
              </a>
            </div>
          </article>
        </div>
      </div>

      {/* Secondary Ledger */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[var(--line)]">
        <article id="project-apiflow" className="py-2">
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <h3 className="text-[19px] font-bold text-[var(--ink)]">
              APIFlow Docs
            </h3>
            <span className="text-small text-[var(--muted)]">
              React, Node.js, Socket.io, CRDT
            </span>
          </div>
          <p className="text-body text-[var(--muted)] mb-2">
            Real-time collaborative OpenAPI documentation and endpoint testing workspace that syncs live across teams.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://api-xckc.onrender.com/dashboard"
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-[14px] font-semibold text-[var(--accent)] hover:underline"
            >
              Open dashboard
            </a>
            <a
              href="https://github.com/yadnesh-thorat/api"
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-[14px] font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
            >
              GitHub
            </a>
          </div>
        </article>

        <article id="project-realestate" className="py-2">
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <h3 className="text-[19px] font-bold text-[var(--ink)]">
              Real Estate Analysis Chatbot
            </h3>
            <span className="text-small text-[var(--muted)]">
              React, Django, Excel Analysis
            </span>
          </div>
          <p className="text-body text-[var(--muted)] mb-2">
            Built for SigmaValue to parse Excel property datasets, render visual trends, and answer natural-language queries.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://realestate-chat-frontend.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-[14px] font-semibold text-[var(--accent)] hover:underline"
            >
              Open live app
            </a>
            <a
              href="https://github.com/yadnesh-thorat/real_estate_chatbot"
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-[14px] font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
            >
              GitHub
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Projects;
