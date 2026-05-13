'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface StatusDotProps {
  color?: string;
  size?: number;
  pulse?: boolean;
}

function StatusDot({ color = '#a78bfa', size = 8, pulse = true }: StatusDotProps) {
  return (
    <span className="relative inline-flex" style={{ width: size, height: size }}>
      {pulse && (
        <span
          className="animate-pulse-ring absolute inline-flex rounded-full"
          style={{ width: size, height: size, background: color, opacity: 0.35 }}
        />
      )}
      <span
        className="animate-pulse-dot relative inline-flex rounded-full"
        style={{ width: size, height: size, background: color }}
      />
    </span>
  );
}

function SchedulingCard() {
  const activations = [
    { city: 'Portland', reps: 8, status: 'confirmed', time: '06:15 AM' },
    { city: 'Seattle', reps: 5, status: 'staging', time: '06:40 AM' },
    { city: 'Boise', reps: 6, status: 'confirmed', time: '07:05 AM' },
    { city: 'Spokane', reps: 4, status: 'pending', time: '07:20 AM' },
    { city: 'Tacoma', reps: 7, status: 'confirmed', time: '06:50 AM' },
  ];

  const statusColors: Record<string, string> = {
    confirmed: '#a78bfa',
    staging: '#fbbf24',
    pending: 'rgba(236,238,243,0.35)',
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-surface-subtle">
          Tomorrow · Pacific Northwest sweep
        </span>
        <span className="text-xs font-semibold text-accent">40 people rostered</span>
      </div>
      {activations.map((a, i) => (
        <div
          key={a.city}
          className="flex items-center justify-between rounded-lg px-3 py-2.5 bg-white/[0.04] border border-surface-border"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex items-center gap-2.5">
            <StatusDot color={statusColors[a.status]} size={7} pulse={a.status === 'confirmed'} />
            <span className="text-sm font-semibold text-surface-fg">{a.city}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-surface-muted">
              {a.reps} staff
            </span>
            <span
              className="text-xs font-semibold tabular-nums"
              style={{ color: a.status === 'confirmed' ? '#c4b5fd' : 'rgba(236,238,243,0.45)' }}
            >
              {a.time}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function GPSRoutingCard() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 400);
    return () => clearTimeout(timer);
  }, []);

  const nodes = [
    { x: 30, y: 140, label: 'Hub', color: '#6d28d9' },
    { x: 90, y: 60, label: 'Stop 1', color: '#a78bfa' },
    { x: 170, y: 100, label: 'Stop 2', color: '#a78bfa' },
    { x: 240, y: 45, label: 'Stop 3', color: '#a78bfa' },
    { x: 310, y: 120, label: 'Stop 4', color: '#a78bfa' },
    { x: 370, y: 75, label: 'Base', color: '#7c3aed' },
  ];

  const pathD = nodes.map((n, i) => `${i === 0 ? 'M' : 'L'} ${n.x} ${n.y}`).join(' ');

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <StatusDot color="#a78bfa" size={7} />
          <span className="text-xs font-semibold text-accent">Live routing · 6 crews moving</span>
        </div>
        <span className="text-xs font-medium rounded-full px-2 py-0.5 bg-accent-dim text-accent border border-white/[0.06]">
          12 min median replan
        </span>
      </div>

      <div
        className="rounded-lg overflow-hidden relative border border-surface-border bg-white/[0.02]"
        style={{ height: 160 }}
      >
        <svg className="absolute inset-0 w-full h-full opacity-[0.09]" aria-hidden>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={`h${i}`} x1="0" y1={i * 23} x2="400" y2={i * 23} stroke="white" strokeWidth="0.5" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="200" stroke="white" strokeWidth="0.5" />
          ))}
        </svg>

        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 400 160"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <path
            d={pathD}
            fill="none"
            stroke="#a78bfa"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="400"
            strokeDashoffset={animated ? 0 : 400}
            style={{
              transition: animated ? 'stroke-dashoffset 2.5s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
              opacity: 0.85,
            }}
          />
          <path
            d={pathD}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="400"
            strokeDashoffset={animated ? 0 : 400}
            style={{
              transition: animated ? 'stroke-dashoffset 2.5s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
              opacity: 0.1,
              filter: 'blur(2px)',
            }}
          />
          {nodes.map((n, i) => (
            <g key={i} style={{ opacity: animated ? 1 : 0, transition: `opacity 0.3s ease ${0.3 + i * 0.15}s` }}>
              <circle cx={n.x} cy={n.y} r={5} fill={n.color} opacity={0.2} />
              <circle cx={n.x} cy={n.y} r={3} fill={n.color} />
            </g>
          ))}
          {animated && (
            <circle r="4" fill="#c4b5fd" opacity={0.95}>
              <animateMotion dur="4s" repeatCount="indefinite" path={pathD} />
            </circle>
          )}
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { label: 'Miles avoided', value: '792' },
          { label: 'On-time arrivals', value: '93%' },
          { label: 'Conflicts', value: '0' },
        ].map((s) => (
          <div key={s.label} className="rounded-lg px-3 py-2 text-center bg-white/[0.04] border border-surface-border">
            <div className="text-sm font-extrabold tabular-nums text-accent">{s.value}</div>
            <div className="text-xs font-medium mt-0.5 text-surface-subtle">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhotoVerificationCard() {
  const [visiblePhotos, setVisiblePhotos] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisiblePhotos((prev) => {
        if (prev < 6) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 350);
    return () => clearInterval(interval);
  }, []);

  const photos = [
    { src: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?w=200&h=200&fit=crop', label: 'Fixture reset · Retail partner A', status: 'approved' },
    { src: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?w=200&h=200&fit=crop', label: 'OOH placement · Downtown board', status: 'approved' },
    { src: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?w=200&h=200&fit=crop', label: 'Endcap build · Flagship store', status: 'pending' },
    { src: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?w=200&h=200&fit=crop', label: 'Pop-up · Civic plaza', status: 'approved' },
    { src: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?w=200&h=200&fit=crop', label: 'Install · Convention hall', status: 'approved' },
    { src: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?w=200&h=200&fit=crop', label: 'Audit · Membership club', status: 'approved' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <StatusDot color="#a78bfa" size={7} />
          <span className="text-xs font-semibold text-surface-fg">Verification queue</span>
        </div>
        <span className="text-xs font-semibold tabular-nums text-accent">
          {visiblePhotos}/6 uploads
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {photos.map((p, i) => (
          <div
            key={i}
            className="relative rounded-lg overflow-hidden border border-surface-border"
            style={{
              aspectRatio: '1',
              opacity: i < visiblePhotos ? 1 : 0,
              transform: i < visiblePhotos ? 'scale(1)' : 'scale(0.92)',
              transition: 'opacity 0.35s ease, transform 0.35s ease',
            }}
          >
            <AppImage src={p.src} alt={p.label} fill className="object-cover" sizes="80px" />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#101218]/88 to-transparent pointer-events-none"
              aria-hidden
            />
            <div className="absolute bottom-1 left-1 right-1">
              <div
                className="text-center text-[9px] font-semibold rounded px-1 py-0.5 border"
                style={{
                  background: p.status === 'approved' ? 'rgba(167,139,250,0.22)' : 'rgba(251,191,36,0.18)',
                  color: p.status === 'approved' ? '#ddd6fe' : '#fbbf24',
                  borderColor: p.status === 'approved' ? 'rgba(167,139,250,0.35)' : 'rgba(251,191,36,0.35)',
                }}
              >
                {p.status === 'approved' ? '✓' : '…'}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1 rounded-full overflow-hidden h-1 bg-white/[0.08]">
          <div
            className="h-full rounded-full bg-accent-strong transition-[width] duration-300 ease-out"
            style={{ width: `${(visiblePhotos / 6) * 100}%` }}
          />
        </div>
        <span className="text-xs font-semibold tabular-nums text-surface-muted">
          {Math.round((visiblePhotos / 6) * 100)}%
        </span>
      </div>
    </div>
  );
}

function ClientDashboardCard() {
  const metrics = [
    { label: 'Programs live', value: '52', change: '+4', up: true },
    { label: 'Completion', value: '95%', change: '+3%', up: true },
    { label: 'Avg dwell', value: '4.0h', change: '+0.6h', up: true },
    { label: 'Open issues', value: '3', change: '-9', up: false },
  ];

  const barData = [58, 74, 62, 88, 80, 72, 94, 86, 69, 83, 90, 77];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <StatusDot color="#a78bfa" size={7} />
          <span className="text-xs font-semibold text-surface-fg">Client visibility</span>
        </div>
        <span className="text-xs font-medium rounded-full px-2 py-0.5 bg-accent-dim text-accent border border-white/[0.06]">
          Secure share link
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-lg p-3 bg-white/[0.04] border border-surface-border"
          >
            <div className="text-xl font-extrabold tabular-nums leading-none mb-1 text-surface-fg">
              {m.value}
            </div>
            <div className="text-xs font-medium text-surface-muted">{m.label}</div>
            <div className={`text-xs font-semibold mt-1 ${m.up ? 'text-accent' : 'text-red-400'}`}>
              {m.change} vs last week
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-end gap-1 h-10">
        {barData.map((v, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-primary/35 transition-[height] duration-500 ease-out"
            style={{
              height: `${v}%`,
              backgroundColor: i === barData.length - 1 ? '#7c3aed' : `rgba(109, 40, 217, ${0.22 + (v / 100) * 0.45})`,
              transitionDelay: `${i * 35}ms`,
            }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs font-medium text-surface-subtle">Last 12 programs</span>
        <span className="text-xs font-semibold text-accent">Steady climb</span>
      </div>
    </div>
  );
}

interface FeatureCard {
  stage: string;
  title: string;
  description: string;
  tag: string;
  colSpan?: string;
  content: React.ReactNode;
}

export default function FeatureCards() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const reveals = cardsRef.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const cards: FeatureCard[] = [
    {
      stage: '01 · Plan',
      title: 'Capacity planning without the puzzle',
      description:
        'Balance territories, skills, and travel windows in one pass. Conflicts surface before anyone prints a run sheet.',
      tag: 'Scheduling',
      colSpan: 'lg:col-span-7',
      content: <SchedulingCard />,
    },
    {
      stage: '02 · Execute',
      title: 'Routing that reacts to real life',
      description:
        'When a site slips or a window moves, affected crews get a fresh sequence in minutes—no all-hands thread required.',
      tag: 'Live routing',
      colSpan: 'lg:col-span-5',
      content: <GPSRoutingCard />,
    },
    {
      stage: '03 · Prove',
      title: 'Check-ins teams will actually use',
      description:
        'Lightweight capture ties photos, timestamps, and locations to tasks so QA and finance see evidence while teams are still on site.',
      tag: 'Verification',
      colSpan: 'lg:col-span-5',
      content: <PhotoVerificationCard />,
    },
    {
      stage: '04 · Report',
      title: 'Dashboards clients open on their own',
      description:
        'Share a live view of throughput, exceptions, and coverage—so weekly decks become optional instead of mandatory.',
      tag: 'Stakeholder view',
      colSpan: 'lg:col-span-7',
      content: <ClientDashboardCard />,
    },
  ];

  return (
    <div ref={cardsRef} className="grid lg:grid-cols-12 gap-5">
      {cards.map((card, i) => (
        <div
          key={card.stage}
          className={`reveal reveal-delay-${i + 1} card-glow rounded-xl p-6 lg:p-7 bg-surface-card border border-surface-border ${card.colSpan || ''}`}
        >
          <div className="flex items-start justify-between mb-5 gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] mb-2 text-surface-subtle">
                {card.stage}
              </div>
              <h3 className="text-base font-semibold leading-snug text-surface-fg">{card.title}</h3>
            </div>
            <span className="text-xs font-semibold rounded-full px-2.5 py-1 shrink-0 bg-primary/15 text-accent border border-accent/20">
              {card.tag}
            </span>
          </div>

          <p className="text-sm leading-relaxed mb-6 text-surface-muted">{card.description}</p>

          {card.content}
        </div>
      ))}
    </div>
  );
}
