import React from 'react';
import type { Metadata } from 'next';
import InteractiveAiVideo12kGuide from '@/components/InteractiveAiVideo12kGuide';

export const metadata: Metadata = {
  title: 'Pro AI Video Workflow (₹12,000 Client Playbook) — Guide by Nirmal',
  description:
    'Make a client-grade 5-minute video with ChatGPT, licensed voiceover (ElevenLabs Starter or Kokoro-82M), local GPU ComfyUI models, and DaVinci Resolve.',
};

export default function AiVideoWorkflowPage() {
  return <InteractiveAiVideo12kGuide />;
}
