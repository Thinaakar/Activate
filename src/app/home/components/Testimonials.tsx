'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "We coordinated thirty-one markets from a shared sheet and three noisy channels. Fieldline replaced the Sunday-night scramble with a plan we can trust—and our clients finally get one link instead of a PDF every morning.",
    name: 'Elena Brooks',
    role: 'Head of Field Programs',
    company: 'Brightline Experiential',
    metric: '31',
    metricLabel: 'markets unified',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=120&h=120&fit=crop&crop=face',
  },
  {
    quote:
      "Re-routing used to mean paging everyone until someone answered. Now the app pushes a new order of stops and we watch compliance tick up without sending another reminder.",
    name: 'Samir Patel',
    role: 'Director of Retail Ops',
    company: 'Harbor Signal Group',
    metric: '89%',
    metricLabel: 'first-attempt arrivals',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?w=120&h=120&fit=crop&crop=face',
  },
  {
    quote:
      "Audit packs that took ten days now compile as the work happens. That velocity helped us expand two anchor accounts without adding back-office headcount.",
    name: 'Jordan Lee',
    role: 'Regional Lead, Operations',
    company: 'Northwind Field Services',
    metric: '2',
    metricLabel: 'net-new enterprise wins',
    avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?w=120&h=120&fit=crop&crop=face',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid lg:grid-cols-3 gap-6">
      {testimonials.map((t, i) => (
        <div
          key={t.name}
          className={`reveal reveal-delay-${i + 1} card-glow rounded-xl p-6 flex flex-col bg-surface-card border border-surface-border`}
        >
          <div className="flex gap-1 mb-4" aria-label="5 out of 5 rating">
            {[...Array(5)].map((_, j) => (
              <svg key={j} width="12" height="12" viewBox="0 0 24 24" fill="#c4b5fd" aria-hidden>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>

          <blockquote className="text-sm leading-relaxed flex-1 mb-5 text-surface-muted">
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          <div className="rounded-lg px-4 py-3 mb-5 flex items-center gap-3 bg-accent-dim border border-accent/15">
            <span className="text-2xl font-extrabold tabular-nums text-accent">{t.metric}</span>
            <span className="text-xs font-semibold text-surface-muted">{t.metricLabel}</span>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-surface-border">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-accent/25">
              <AppImage
                src={t.avatar}
                alt=""
                width={40}
                height={40}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <div className="text-sm font-semibold text-surface-fg">{t.name}</div>
              <div className="text-xs font-medium text-surface-subtle">
                {t.role} · {t.company}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
