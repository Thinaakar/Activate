import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#101218',
};

export const metadata: Metadata = {
  title: 'Fieldline — Operations Hub for Distributed Field Teams',
  description:
    'Fieldline coordinates reps, installers, and auditors across regions with live routing, proof of work, and client-ready visibility—without spreadsheets or noisy chat threads.',
  keywords: [
    'field operations',
    'workforce coordination',
    'routing',
    'proof of visit',
    'activation management',
  ],
  openGraph: {
    title: 'Fieldline — Operations Hub for Distributed Field Teams',
    description:
      'Coordinate field teams, routing, and verification in one place. Built for agencies and brands running multi-market programs.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fieldline — Operations Hub for Distributed Field Teams',
    description:
      'Coordinate field teams, routing, and verification in one place. Built for agencies and brands running multi-market programs.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
