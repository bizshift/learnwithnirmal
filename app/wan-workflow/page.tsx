import React from 'react';
import type { Metadata } from 'next';
import InteractiveLastTicketGuide from '@/components/InteractiveLastTicketGuide';

export const metadata: Metadata = {
  title: 'HappyWan Prime AI Film Workflow (Comment WAN) — Guide by Nirmal',
  description:
    '45-second AI short film workflow on fal.ai using HappyWan Prime Reference-to-Video with two reference images (~₹291 run cost).',
};

export default function WanWorkflowPage() {
  return <InteractiveLastTicketGuide />;
}
