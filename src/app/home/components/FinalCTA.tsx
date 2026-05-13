'use client';

import React, { useEffect, useRef } from 'react';

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.15 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative rounded-2xl overflow-hidden border border-surface-border bg-surface-elevated"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(120% 80% at 100% 0%, rgba(139, 92, 246, 0.14), transparent 55%)',
        }}
        aria-hidden
      />

      <div className="absolute inset-0 pointer-events-none grid-bg opacity-[0.35]" aria-hidden />

      <div className="relative z-10 px-8 py-16 md:py-20 text-center max-w-3xl mx-auto">
        <div
          className="reveal inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 text-xs font-semibold uppercase tracking-[0.18em] bg-accent-dim border border-white/[0.08] text-accent"
        >
          <span className="relative flex h-1.5 w-1.5" aria-hidden>
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent-strong" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-strong" />
          </span>
          No card on file · Guided sandbox with realistic data
        </div>

        <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-extrabold tracking-tight leading-tight mb-5 text-surface-fg">
          Ready when your next wave
          <br />
          <span className="accent-text">of visits goes live.</span>
        </h2>

        <p className="reveal reveal-delay-2 text-lg leading-relaxed mb-10 max-w-xl mx-auto text-surface-muted">
          We stage a twelve-market program, live routing, and sample exceptions so your team validates workflows—not slide
          decks—before rollout week.
        </p>

        <div className="reveal reveal-delay-3 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg text-base font-semibold bg-primary text-white hover:bg-primary-dark active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Start a trial
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg text-base font-semibold border border-surface-border text-surface-fg hover:border-accent/40 hover:text-accent transition-all duration-200 w-full sm:w-auto"
          >
            Watch the two-minute overview ↗
          </a>
        </div>

        <div className="reveal reveal-delay-4 mt-12 flex flex-wrap items-center justify-center gap-8 text-sm">
          {[
            { value: '420+', label: 'organizations on Fieldline' },
            { value: '1.9M', label: 'visits orchestrated' },
            { value: '4.8★', label: 'buyer satisfaction score' },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <span className="font-extrabold text-accent">{s.value}</span>
              <span className="font-medium text-surface-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
