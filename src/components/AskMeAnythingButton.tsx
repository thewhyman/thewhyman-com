'use client';

import React from 'react';

/**
 * Inline link-style button that opens the Ask Me Anything panel. Dispatches the
 * same `open-concierge` window event the navbar and floating launcher use (the
 * event name is an internal symbol; the user-visible name is Ask Me Anything).
 */
export default function AskMeAnythingButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      data-testid="ask-me-anything-inline"
      onClick={() => window.dispatchEvent(new CustomEvent('open-concierge'))}
      className={`font-black text-teal-400 underline underline-offset-4 uppercase tracking-[0.3em] hover:text-teal-300 ${className}`}
    >
      Ask Me Anything
    </button>
  );
}
