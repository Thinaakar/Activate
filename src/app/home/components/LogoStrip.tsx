'use client';

import React from 'react';

const partners = [
  'Brightline Experiential',
  'Harbor Signal Group',
  'Northwind Field Services',
  'Copper Ridge Labs',
  'Signal & Slate',
  'Meridian Outreach',
  'Parallel Field Co.',
  'Atlas Street Team',
  'Keystone Activations',
  'Relay North America',
];

export default function LogoStrip() {
  const doubled = [...partners, ...partners];

  return (
    <div className="relative overflow-hidden py-7">
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-r from-surface-bg to-transparent"
        aria-hidden
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-l from-surface-bg to-transparent"
        aria-hidden
      />
      <div className="flex logos-scroll gap-x-10 items-center" style={{ width: 'max-content' }}>
        {doubled.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex items-center gap-2 shrink-0 px-5 py-2 rounded-lg border border-surface-border bg-white/[0.03] transition-colors duration-200 hover:border-accent/25"
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: i % 3 === 0 ? '#a78bfa' : i % 3 === 1 ? '#7c3aed' : '#c4b5fd',
              }}
              aria-hidden
            />
            <span className="text-xs font-semibold whitespace-nowrap text-surface-subtle">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
