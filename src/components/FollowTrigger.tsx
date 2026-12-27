'use client';

import React from 'react';

/** Button that opens the global Follow dialog (Substack form first, then every channel): the one subscribe path. */
export default function FollowTrigger({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-follow'))} className={className}>
      {children}
    </button>
  );
}
