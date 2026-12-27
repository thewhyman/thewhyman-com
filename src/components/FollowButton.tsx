'use client';

import React from 'react';

/** Page-footer CTA: opens the global Follow everywhere dialog. */
export default function FollowButton({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-2 rounded-3xl border border-[#3AA7AB]/25 bg-[#0C262A]/70 p-8 text-center ${className}`}>
      <p className="text-lg font-extrabold text-white">Like this? Follow The Why Man everywhere.</p>
      <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-follow'))} className="mt-2 rounded-full bg-[#68CFD2] px-7 py-3 text-sm font-extrabold text-[#0C262A] hover:opacity-90">
        Follow everywhere
      </button>
    </div>
  );
}
