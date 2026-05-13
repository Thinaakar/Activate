'use client';

import React, { useEffect, useState } from 'react';

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 900);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 sticky-cta border-t border-surface-border ${
        visible ? 'visible' : ''
      }`}
      style={{
        background: 'rgba(16, 18, 24, 0.96)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
            <span
              className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent-strong opacity-40"
            />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-strong" />
          </span>
          <span className="text-sm font-medium text-surface-muted truncate">
            You modeled the leakage above—next step is seeing how Fieldline contains it.
          </span>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <a
            href="#"
            className="text-sm font-medium text-surface-subtle hover:text-accent transition-colors duration-200"
          >
            Watch the two-minute overview ↗
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-white hover:bg-primary-dark active:scale-[0.98] transition-all duration-200"
          >
            <svg
              width="13"
              height="13"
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
        </div>
      </div>
    </div>
  );
}
