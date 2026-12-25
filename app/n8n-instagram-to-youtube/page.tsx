import React from 'react';
import type { Metadata } from 'next';
import InteractiveN8nIgYoutubeGuide from '@/components/InteractiveN8nIgYoutubeGuide';

export const metadata: Metadata = {
  title: 'Auto-Post Instagram Reels to YouTube Shorts with n8n — Guide by Nirmal',
  description:
    'Beginner layman step-by-step guide: install & self-host n8n cheaply (~₹350/mo), set up Meta Business & Google Cloud APIs (YouTube, Drive, Gmail, Gemini), and import 4 automated workflows.',
  openGraph: {
    title: 'Auto-Post Instagram Reels to YouTube Shorts with n8n (Free Setup)',
    description:
      'Complete n8n automation playbook with downloadable workflow JSON templates, cheap VPS self-hosting options, Meta & Google API setup walkthrough, and live placeholder customizer.',
    type: 'article',
    images: [
      {
        url: '/assets/images/pixel_shortcuts.jpg',
        width: 800,
        height: 800,
        alt: 'Instagram to YouTube Automation in n8n',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Auto-Post Instagram Reels to YouTube Shorts with n8n',
    description:
      'Cheap self-hosted n8n playbook: install n8n, get Meta & Google API keys, and import downloadable JSON workflows.',
    images: ['/assets/images/pixel_shortcuts.jpg'],
  },
};

export default function N8nInstagramToYoutubePage() {
  return <InteractiveN8nIgYoutubeGuide />;
}
