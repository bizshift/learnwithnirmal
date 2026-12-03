import React from 'react';
import type { Metadata } from 'next';
import InteractiveDeepSeekHermesGuide from '@/components/InteractiveDeepSeekHermesGuide';

export const metadata: Metadata = {
  title: 'Connect DeepSeek Uncensored to Hermes and Test Your Website — Guide by Nirmal',
  description:
    'A beginner guide to connecting DeepSeek Uncensored & compatible APIs (Venice, OpenRouter, Experimental AI, TokenRouter) to Hermes Agent, testing your own staging website within strict bounds, documenting evidence in website-review.md, and retesting fixes.',
  openGraph: {
    title: 'Connect DeepSeek Uncensored to Hermes and Test Your Website',
    description:
      'Step-by-step staging website QA & security review workflow using Hermes Agent, browser tools, bounded scope prompts, and OWASP WSTG references.',
    type: 'article',
    images: [
      {
        url: '/assets/deepseek-hermes-website-testing/cover.jpg',
        width: 1080,
        height: 1920,
        alt: 'Connect DeepSeek Uncensored to Hermes and Test Your Website',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Connect DeepSeek Uncensored to Hermes and Test Your Website',
    description:
      'Connect a custom model API to Hermes Agent, test your own staging site within safe boundaries, and generate evidence-based review reports.',
    images: ['/assets/deepseek-hermes-website-testing/cover.jpg'],
  },
};

export default function DeepSeekHermesWebsiteTestingPage() {
  return <InteractiveDeepSeekHermesGuide />;
}
