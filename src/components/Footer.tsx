import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
            <AppLogo
              size={22}
              iconName="MapIcon"
              text="Fieldline"
              className="font-semibold tracking-tight text-sm text-surface-fg"
            />
            <span className="text-xs font-medium text-surface-subtle">© 2026 Northline Systems LLC</span>
          </div>

          <nav className="flex items-center gap-6 flex-wrap justify-center" aria-label="Footer">
            {['Product', 'Pricing', 'Docs', 'Insights', 'Privacy', 'Terms'].map((item) => (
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
            {[
              { id: 'twitter', label: 'Fieldline on X' },
              { id: 'linkedin', label: 'Fieldline on LinkedIn' },
              { id: 'github', label: 'Fieldline on GitHub' },
            ].map((social) => (
              <a
                key={social.id}
                href="#"
                className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/[0.06] text-surface-muted hover:bg-accent-dim hover:text-accent transition-all duration-200"
                aria-label={social.label}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  {social.id === 'twitter' && (
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  )}
                  {social.id === 'linkedin' && (
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                  )}
                  {social.id === 'github' && (
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  )}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
