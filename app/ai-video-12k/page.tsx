import React from 'react';
import type { Metadata } from 'next';
import InteractiveAiVideo12kGuide from '@/components/InteractiveAiVideo12kGuide';

export const metadata: Metadata = {
  title: 'The Pro AI Video Workflow: 5-Minute Client Video (₹12,000 Playbook) — Nirmal',
  description:
    'Complete client-grade AI video production playbook: ChatGPT script & JSON shot list, commercial-licensed ElevenLabs Starter / Kokoro-82M voiceover, WhisperX timing, ComfyUI Wan 2.2 & LTX-2 rendering, DaVinci Resolve mix, and QA checklist.',
  openGraph: {
    title: '5-Minute Client AI Video Workflow — ₹12,000 Playbook',
    description:
      'Step-by-step workflow companion to "I made ₹12,000 editing ONE video": prompts, licensing matrix, 9-slide animated carousel, ComfyUI repos, and QA checklist.',
    type: 'article',
    images: [
      {
        url: '/assets/ai-video-12k/cover.png',
        width: 1080,
        height: 1350,
        alt: 'I made ₹12,000 editing ONE video — Pro AI Video Workflow',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '5-Minute Client AI Video Workflow — ₹12,000 Playbook',
    description:
      'Client-grade 5-minute AI video workflow with ChatGPT, licensed voiceover, ComfyUI local GPU models, and Resolve.',
    images: ['/assets/ai-video-12k/cover.png'],
  },
};

export default function AiVideo12kPage() {
  return <InteractiveAiVideo12kGuide />;
}
