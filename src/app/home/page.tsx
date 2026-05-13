'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroCalculator from './components/HeroCalculator';
import FeatureCards from './components/FeatureCards';
import StatsRow from './components/StatsRow';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import LogoStrip from './components/LogoStrip';
import StickyCTA from './components/StickyCTA';

export default function HomePage() {
  return (
    <>
      <Header />
      <StickyCTA />

      <main className="relative">
        <div className="fixed inset-0 pointer-events-none z-0" aria-hidden>
          <div
            className="absolute top-0 right-0 w-[min(720px,90vw)] h-[min(720px,90vw)] rounded-full opacity-[0.07]"
            style={{
              background: 'radial-gradient(circle, #8b5cf6 0%, transparent 68%)',
              transform: 'translate(28%, -18%)',
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-[min(520px,85vw)] h-[min(520px,85vw)] rounded-full opacity-[0.05]"
            style={{
              background: 'radial-gradient(circle, #a78bfa 0%, transparent 70%)',
              transform: 'translate(-32%, 22%)',
            }}
          />
          <div className="absolute inset-0 grid-bg" />
        </div>

        <section className="relative z-10 pt-32 pb-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-center mb-8 animate-drift-up">
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] bg-accent-dim border border-white/[0.08] text-accent">
                <span className="relative flex h-1.5 w-1.5" aria-hidden>
                  <span
                    className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent-strong opacity-50"
                  />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-strong" />
                </span>
                Live coordination · Trusted by multi-market programs
              </div>
            </div>

            <div className="text-center mb-5 animate-drift-up" style={{ animationDelay: '0.08s' }}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-surface-fg leading-[1.08] animate-drift-up">
                Hidden inefficiency
                <br />
                in field programs <span className="accent-text">adds up fast.</span>
              </h1>
            </div>

            <p
              className="text-center text-lg md:text-xl font-medium text-surface-muted max-w-2xl mx-auto mb-3 leading-relaxed animate-drift-up"
              style={{ animationDelay: '0.15s' }}
            >
              Adjust the model to see the impact.
            </p>

            <p
              className="text-center text-base text-surface-subtle max-w-xl mx-auto mb-14 leading-relaxed animate-drift-up"
              style={{ animationDelay: '0.2s' }}
            >
              Fieldline aligns crews, territories, and proof-of-work so operations leads can run nationwide
              activations without losing hours to reroutes, duplicate comms, or stale status updates.
            </p>

            <div className="animate-drift-up" style={{ animationDelay: '0.28s' }}>
              <HeroCalculator />
            </div>

            <div className="relative mt-10 flex justify-center gap-3 flex-wrap">
              <div className="animate-float-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold bg-surface-elevated/90 border border-surface-border text-surface-muted backdrop-blur-sm">
                <span className="text-accent" aria-hidden>
                  ✓
                </span>{' '}
                Trial workspace—no procurement form
              </div>
              <div
                className="animate-float-badge-slow inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold bg-surface-elevated/90 border border-surface-border text-surface-muted backdrop-blur-sm"
                style={{ animationDelay: '1s' }}
              >
                <span className="text-accent" aria-hidden>
                  ✓
                </span>{' '}
                Sample 12-market rollout included
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 py-6 border-y border-surface-border">
          <div className="max-w-7xl mx-auto px-6 mb-4">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-surface-subtle">
              Partners running retail, sampling, and install programs across 40+ metros
            </p>
          </div>
          <LogoStrip />
        </section>

        <section className="relative z-10 py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] mb-5 bg-accent-dim border border-white/[0.08] text-accent">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Four connected phases
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-surface-fg leading-tight">
                From first brief
                <br />
                <span className="accent-text">to a steady weekly rhythm.</span>
              </h2>
            </div>

            <FeatureCards />
          </div>
        </section>

        <section className="relative z-10 py-14 px-6">
          <div className="max-w-7xl mx-auto">
            <StatsRow />
          </div>
        </section>

        <section className="relative z-10 py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14 text-center">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-surface-fg mb-4 leading-tight">
                What program leads report
                <br />
                <span className="accent-text">after the first 60 days.</span>
              </h2>
              <p className="text-base text-surface-muted max-w-2xl mx-auto leading-relaxed">
                Outcomes from teams that replaced manual trackers with a single operational layer.
              </p>
            </div>

            <Testimonials />
          </div>
        </section>

        <section className="relative z-10 py-24 px-6 pb-36">
          <div className="max-w-5xl mx-auto">
            <FinalCTA />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
