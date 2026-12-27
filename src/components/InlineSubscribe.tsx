'use client';

import React, { useId } from 'react';
import SubstackSubscribe from './SubstackSubscribe';

/**
 * Compact subscribe card for the MIDDLE of a page's content flow (between sections), so a visitor who skipped the
 * Follow modal still meets a subscribe form where they are reading. Reuses the one SubstackSubscribe form; each
 * instance gets a unique id (useId) so several forms on one page never collide on input ids or iframe targets.
 * Substack is the newsletter channel; thewhyman.com stays home.
 */
export default function InlineSubscribe({ className = '' }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <aside
      data-testid="inline-subscribe"
      aria-label="Subscribe to the newsletter"
      className={`my-12 rounded-2xl border border-[#3AA7AB]/30 bg-[#0C262A]/70 p-5 sm:p-6 ${className}`}
    >
      <div className="grid items-center gap-4 md:grid-cols-[1fr_minmax(0,26rem)] md:gap-8">
        <div className="text-center md:text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#68CFD2]/80">Newsletter · Substack</p>
          <p className="mt-1 text-lg font-extrabold leading-snug text-white">Get the next one in your inbox.</p>
          <p className="mt-1 text-sm text-[#9fc4c6]">New writing from The Why Man, delivered weekly. thewhyman.com is home.</p>
        </div>
        <SubstackSubscribe id={`inline-${uid}`} />
      </div>
    </aside>
  );
}
