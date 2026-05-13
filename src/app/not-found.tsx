'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

export default function NotFound() {
  const router = useRouter();

  const handleGoHome = () => {
    router?.push('/home');
  };

  const handleGoBack = () => {
    if (typeof window !== 'undefined') {
      window.history?.back();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface-bg px-4 py-16">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-8">
          <p className="text-8xl font-extrabold text-accent/20 select-none" aria-hidden>
            404
          </p>
        </div>

        <h1 className="text-2xl font-semibold text-surface-fg mb-3">Page not found</h1>
        <p className="text-surface-muted mb-10 leading-relaxed">
          The address may be outdated or the page could have moved. Choose a path below to continue.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark active:scale-[0.98] transition-all duration-200"
          >
            <Icon name="ArrowLeftIcon" size={16} />
            Go back
          </button>

          <button
            type="button"
            onClick={handleGoHome}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-surface-border bg-surface-card px-6 py-3 text-sm font-semibold text-surface-fg hover:border-accent/35 hover:text-accent transition-all duration-200"
          >
            <Icon name="HomeIcon" size={16} />
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
