'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 ease-out"
      style={{
        background: scrolled ? 'rgba(16, 18, 24, 0.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-bg-border)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between min-h-[4.5rem] py-3">
        <div className="flex items-center gap-2">
          <AppLogo
            size={28}
            iconName="MapIcon"
            text="Fieldline"
            className="text-surface-fg font-semibold tracking-tight text-lg"
          />
        </div>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {['Product', 'Solutions', 'Pricing', 'Stories'].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-surface-muted hover:text-surface-fg transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden md:inline-flex text-sm font-semibold text-surface-muted hover:text-surface-fg transition-colors duration-200"
          >
            Log in
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-primary text-white hover:bg-primary-dark active:scale-[0.98] transition-all duration-200"
          >
            Start a trial
          </a>
        </div>
      </div>
    </header>
  );
}
