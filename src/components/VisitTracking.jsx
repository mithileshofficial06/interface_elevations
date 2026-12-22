'use client';

import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { pageview } from '@vercel/analytics';

const ACTIONS = [
  ['a[href^="tel:"]', 'call'],
  ['a[href*="wa.me"]', 'whatsapp'],
  ['a[href^="mailto:"]', 'email'],
];

// Custom events need a paid Vercel plan, so actions are recorded as pages: look for /action/... under Pages.
const record = (action) => pageview({ route: `/action/${action}`, path: `/action/${action}` });

/* Counts visits, and taps on call, WhatsApp, email and the enquiry form. No personal details are sent. */
export default function VisitTracking() {
  useEffect(() => {
    const onClick = (e) => {
      const match = ACTIONS.find(([selector]) => e.target.closest?.(selector));
      if (match) record(match[1]);
    };
    const onEnquiry = (e) => record(`enquiry-${e.detail}`);
    document.addEventListener('click', onClick);
    window.addEventListener('enquiry', onEnquiry);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('enquiry', onEnquiry);
    };
  }, []);

  return <Analytics />;
}
