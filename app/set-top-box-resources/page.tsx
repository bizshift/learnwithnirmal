import React from 'react';
import type { Metadata } from 'next';
import InteractiveSetTopBoxGuide from '@/components/InteractiveSetTopBoxGuide';

export const metadata: Metadata = {
  title: 'Set-Top Box Setup & Jio STB "No Internet" Fix (Ad-Block Proxy) — Nirmal',
  description:
    'Fix Jio STB (JMSD200A) "No Internet" on Airtel Fiber and ad-block every app with a stdlib-only local Python proxy — no root, no ADB — plus Jio AirFiber teardown, Airtel Xstream ADB, and Jio sideloading GitHub repos.',
  openGraph: {
    title: 'Fix Jio STB "No Internet" on Airtel + Ad-Block Proxy & STB Resources',
    description:
      'Download proxy.py, set up static LAN IP + Ethernet manual proxy on Jio JMSD200A, and explore all community set-top box GitHub repos.',
    type: 'article',
    images: [
      {
        url: '/assets/images/pixel_pc_console.jpg',
        width: 800,
        height: 800,
        alt: 'Set-Top Box Proxy & Hardware Resources',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jio STB No Internet Fix + Ad-Blocking Proxy & Resources',
    description:
      'Local Python proxy for Jio JMSD200A on non-Jio ISPs + community set-top box GitHub references.',
    images: ['/assets/images/pixel_pc_console.jpg'],
  },
};

export default function SetTopBoxResourcesPage() {
  return <InteractiveSetTopBoxGuide />;
}
