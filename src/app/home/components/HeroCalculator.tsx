'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

const HOURLY_RATE = 28;
const DRIVE_WASTE_HOURS_PER_REP_PER_CITY_PER_DAY = 0.85;
const FIELDLINE_SAVINGS_FACTOR = 0.62;

function formatCurrency(n: number): string {
  if (n >= 1000) {
    return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }
  return '$' + n.toFixed(0);
}

export default function HeroCalculator() {
  const [reps, setReps] = useState(42);
  const [cities, setCities] = useState(6);
  const [days, setDays] = useState(5);
  const [displayedSavings, setDisplayedSavings] = useState(0);
  const animFrameRef = useRef<number | null>(null);
  const prevTargetRef = useRef(0);

  const wastedCost = Math.round(
    reps * cities * days * DRIVE_WASTE_HOURS_PER_REP_PER_CITY_PER_DAY * HOURLY_RATE
  );
  const savings = Math.round(wastedCost * FIELDLINE_SAVINGS_FACTOR);

  const animateTo = useCallback((target: number) => {
    const start = prevTargetRef.current;
    const duration = 600;
    const startTime = performance.now();

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      setDisplayedSavings(current);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        prevTargetRef.current = target;
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    animateTo(savings);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [savings, animateTo]);

  useEffect(() => {
    prevTargetRef.current = 0;
    animateTo(savings);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sliders = [
    {
      label: 'Field staff',
      value: reps,
      min: 5,
      max: 200,
      step: 1,
      unit: 'people',
      onChange: (v: number) => setReps(v),
      color: '#8b5cf6',
    },
    {
      label: 'Active regions',
      value: cities,
      min: 1,
      max: 40,
      step: 1,
      unit: 'markets',
      onChange: (v: number) => setCities(v),
      color: '#7c3aed',
    },
    {
      label: 'Program duration',
      value: days,
      min: 1,
      max: 30,
      step: 1,
      unit: 'days',
      onChange: (v: number) => setDays(v),
      color: '#6d28d9',
    },
  ];

  return (
    <div className="relative w-full max-w-2xl mx-auto rounded-xl overflow-hidden bg-surface-card/95 backdrop-blur-md border border-surface-border">
      <div className="px-6 pt-6 pb-4 border-b border-surface-border flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-surface-subtle">
          Estimated leakage
        </span>
        <span className="text-sm font-semibold text-surface-fg">
          {reps} staff
        </span>
        <span className="text-surface-subtle">×</span>
        <span className="text-sm font-semibold text-surface-fg">
          {cities} markets
        </span>
        <span className="text-surface-subtle">×</span>
        <span className="text-sm font-semibold text-surface-fg">
          {days}-day window
        </span>
        <span className="text-surface-subtle">=</span>
        <span className="text-sm font-semibold text-red-400">{formatCurrency(wastedCost)} at risk</span>
      </div>

      <div className="px-6 py-6 space-y-6">
        {sliders.map((s) => {
          const pct = ((s.value - s.min) / (s.max - s.min)) * 100;
          return (
            <div key={s.label}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-surface-muted">
                  {s.label}
                </span>
                <span className="text-sm font-semibold tabular-nums text-surface-fg">
                  {s.value} <span className="text-surface-subtle font-medium">{s.unit}</span>
                </span>
              </div>
              <div className="relative">
                <div
                  className="absolute top-1/2 left-0 h-1 rounded-full -translate-y-1/2 pointer-events-none opacity-90"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: s.color,
                    transition: 'width 0.05s ease',
                  }}
                />
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={s.value}
                  onChange={(e) => s.onChange(Number(e.target.value))}
                  className="dispatch-slider relative"
                  aria-label={s.label}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mx-4 mb-4 rounded-lg p-5 bg-primary/10 border border-accent/25">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] mb-1.5 text-accent">
              Fieldline typically recovers
            </p>
            <div className="text-4xl font-extrabold tabular-nums leading-none text-accent">
              {formatCurrency(displayedSavings)}
            </div>
            <p className="text-xs mt-2 font-medium text-surface-muted leading-relaxed">
              per program cycle · modeled at 62% of recoverable transit and idle time
            </p>
          </div>

          <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-white hover:bg-primary-dark active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
            >
              <svg
                width="14"
                height="14"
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
              className="text-xs font-medium text-center text-surface-muted hover:text-accent transition-colors duration-200"
            >
              Watch the two-minute overview ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
