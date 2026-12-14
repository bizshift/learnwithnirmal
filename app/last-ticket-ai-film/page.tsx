import React from 'react';
import type { Metadata } from 'next';
import InteractiveLastTicketGuide from '@/components/InteractiveLastTicketGuide';

export const metadata: Metadata = {
  title: '45-Second AI Film With Two Reference Images (HappyWan Prime) — Nirmal',
  description:
    'How I made The Last Ticket — a 45-second animated Rajinikanth tribute with HappyWan Prime on fal.ai using 1 character sheet, 1 storyboard, and 1 prompt for US$3.15 (~₹291).',
  openGraph: {
    title: '45-Second AI Film With Two Reference Images — HappyWan Prime Workflow',
    description:
      'Watch the finished 45s film, download the character sheet, 9-panel storyboard, 690-line reusable prompt, and Instagram carousel pack.',
    type: 'article',
    images: [
      {
        url: '/assets/last-ticket/carousel-cover.png',
        width: 1080,
        height: 1350,
        alt: '45-Second AI Film With Two Reference Images',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '45-Second AI Film With Two Reference Images (HappyWan Prime)',
    description:
      'One character sheet, one storyboard, one prompt (~₹291 on fal.ai). Includes finished film and full downloadable prompt.',
    images: ['/assets/last-ticket/carousel-cover.png'],
  },
};

export default function LastTicketAiFilmPage() {
  return <InteractiveLastTicketGuide />;
}
