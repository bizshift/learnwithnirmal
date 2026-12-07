import React from 'react';
import type { Metadata } from 'next';
import InteractiveWordPressHardeningGuide from '@/components/InteractiveWordPressHardeningGuide';

export const metadata: Metadata = {
  title: 'WordPress Hardening Playbook — Free Guide by Nirmal',
  description:
    'A build-and-operate security standard for WordPress sites: 10 sequential phases covering PHP runtime, uploads PHP execution blocking, 2FA, XML-RPC removal, Cloudflare WAF, security headers, 3-2-1 backups, custom PHP rules, and incident response.',
  openGraph: {
    title: 'WordPress Hardening Playbook — Build & Operate Standard',
    description:
      'Shrink surface, harden the door, and be able to see and undo. Interactive 10-phase WordPress security playbook with copy-paste Apache/wp-config snippets and verification checks.',
    type: 'article',
    images: [
      {
        url: '/assets/images/pixel_opensource.jpg',
        width: 800,
        height: 800,
        alt: 'WordPress Hardening Playbook',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WordPress Hardening Playbook',
    description:
      'Interactive 10-phase WordPress security runbook: copyable .htaccess/wp-config snippets, plugin stack, custom PHP rules, and incident response.',
    images: ['/assets/images/pixel_opensource.jpg'],
  },
};

export default function WordPressHardeningPlaybookPage() {
  return <InteractiveWordPressHardeningGuide />;
}
