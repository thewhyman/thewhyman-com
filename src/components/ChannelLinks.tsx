'use client';

import React from 'react';
import ChannelIcon from './ChannelIcon';
import { CHANNELS } from '@/data/channels';

/** The one channel set on the homepage: all 5 channels, plus a Follow button that opens the Follow everywhere modal. */
export default function ChannelLinks({ className = '' }: { className?: string }) {
  return (
    <nav aria-label="Follow The Why Man" data-testid="channel-links" className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 ${className}`}>
      {CHANNELS.map((c) => (
        <a
          key={c.id}
          href={c.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-channel={c.id}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors hover:text-teal-300 focus:outline-none focus-visible:text-teal-300"
        >
          <ChannelIcon id={c.id} className="h-4 w-4" />
          {c.label}
        </a>
      ))}
      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent('open-follow'))}
        className="rounded-full bg-teal-400 px-5 py-2 text-xs font-black uppercase tracking-widest text-black transition-colors hover:bg-white"
      >
        Follow
      </button>
    </nav>
  );
}
