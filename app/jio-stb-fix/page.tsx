import React from 'react';
import type { Metadata } from 'next';
import InteractiveSetTopBoxGuide from '@/components/InteractiveSetTopBoxGuide';

export const metadata: Metadata = {
  title: 'Fix Jio STB "No Internet" on Airtel + Ad-Block Proxy — Guide by Nirmal',
  description:
    'Step-by-step guide to running a local stdlib Python HTTP proxy that answers Jio netcheck API and blocks ads on Jio STB JMSD200A.',
};

export default function JioStbFixPage() {
  return <InteractiveSetTopBoxGuide />;
}
