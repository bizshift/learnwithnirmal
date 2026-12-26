import React from 'react';
import type { Metadata } from 'next';
import InteractiveOpenHiggsfieldGuide from '@/components/InteractiveOpenHiggsfieldGuide';

const title = 'Run your own AI video studio with OpenHiggsfield — Guide by Nirmal';
const description =
  'Set up OpenHiggsfield on Google Colab in 4 steps: open the notebook, pick a GPU, run it, and make AI videos with sound. No powerful PC or coding needed.';
const image = '/assets/openhiggsfield/studio.jpg';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'article',
    images: [{ url: image, width: 1440, height: 810, alt: 'The OpenHiggsfield studio' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function OpenHiggsfieldPage() {
  return <InteractiveOpenHiggsfieldGuide />;
}
