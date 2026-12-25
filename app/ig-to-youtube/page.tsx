import React from 'react';
import type { Metadata } from 'next';
import InteractiveN8nIgYoutubeGuide from '@/components/InteractiveN8nIgYoutubeGuide';

export const metadata: Metadata = {
  title: 'Instagram to YouTube Shorts n8n Automation — Guide by Nirmal',
  description:
    'Beginner guide to self-hosting n8n cheaply and automatically posting Instagram Reels to scheduled YouTube Shorts.',
};

export default function IgToYoutubePage() {
  return <InteractiveN8nIgYoutubeGuide />;
}
