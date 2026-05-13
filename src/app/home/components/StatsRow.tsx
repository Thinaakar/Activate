'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Stat {
  value: string;
  label: string;
  sub: string;
  suffix?: string;
}

const stats: Stat[] = [
  {
    value: '71',
    suffix: '%',
    label: 'Fewer missed stops',
    sub: 'median improvement across Fieldline workspaces in 2025',
  },
  {
    value: '12',
    suffix: ' min',
    label: 'Typical replan window',
    sub: 'compared with multi-hour coordination over chat',
  },
  {
    value: '3.9x',
    label: 'Payback in quarter one',
    sub: 'for organizations with 20 or more field roles',
  },
  {
    value: '97',
    suffix: '%',
    label: 'Verified check-in rate',
    sub: 'location-aware with media-backed tasks',
  },
];

function AnimatedNumber({ value, suffix }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayed, setDisplayed] = useState('0');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const isFloat = value.includes('.');
    const numericStr = value.replace(/[^0-9.]/g, '');
    const target = parseFloat(numericStr);
    const extra = value.replace(numericStr, '');

    if (isNaN(target)) {
      setDisplayed(value);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplayed((isFloat ? current.toFixed(1) : Math.round(current).toString()) + extra);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [started, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayed}
      {suffix}
    </span>
  );
}

export default function StatsRow() {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    rowRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rowRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`reveal reveal-delay-${i + 1} rounded-xl p-6 text-center bg-surface-elevated/60 border border-surface-border`}
        >
          <div className="text-4xl font-extrabold leading-none mb-2 text-accent">
            <AnimatedNumber value={stat.value} suffix={stat.suffix} />
          </div>
          <div className="text-sm font-semibold mb-1.5 text-surface-fg leading-snug">{stat.label}</div>
          <div className="text-xs leading-relaxed text-surface-subtle">{stat.sub}</div>
        </div>
      ))}
    </div>
  );
}
