'use client';

import React from 'react';
import Link from 'next/link';
import ChannelIcon from './ChannelIcon';
import ShareBar from './ShareBar';
import { CHANNELS } from '@/data/channels';

/** The one site footer (rendered by the root layout, never per page): home + the 5 channels + Follow + Share. Kept compact on purpose. */
export default function SiteFooter() {
  return (
    <footer data-testid="site-footer" aria-label="Site footer" className="relative z-10 border-t border-[#3AA7AB]/25 bg-[#071a1d] px-5 py-5 text-zinc-300 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-3">
          <p className="text-base font-extrabold text-white">
            <span className="text-[#68CFD2]">thewhyman.com</span> is home. <span className="hidden text-sm font-normal text-[#9fc4c6] sm:inline">Find me on:</span>
          </p>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-follow'))}
            className="shrink-0 rounded-full bg-[#68CFD2] px-5 py-1.5 text-sm font-extrabold text-[#0C262A] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Follow
          </button>
        </div>

        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {CHANNELS.map((c) => (
            <li key={c.id} className="last:col-span-2 sm:last:col-span-1">
              <a
                href={c.followUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-channel={c.id}
                className="group flex h-full items-start gap-2 rounded-lg border border-[#3AA7AB]/25 bg-[#0C262A]/60 px-2.5 py-2 transition-colors hover:border-[#68CFD2]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68CFD2]"
              >
                <ChannelIcon id={c.id} className="mt-0.5 h-4 w-4 shrink-0 text-[#68CFD2]" />
                <span className="flex flex-col">
                  <span className="text-[13px] font-bold leading-tight text-white group-hover:text-[#68CFD2]">{c.label}</span>
                  <span className="text-[11px] leading-tight text-[#9fc4c6]">{c.sub}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-3 border-t border-[#3AA7AB]/20 pt-3">
          <ShareBar compact heading="Share" />
        </div>

        {/* Full-width 1-liner: identity left, site links right (same order as the nav). Wraps only on narrow mobile. */}
        <div
          data-testid="site-footer-oneliner"
          className="mt-3 flex flex-col gap-2 border-t border-[#3AA7AB]/20 pt-3 text-xs text-[#9fc4c6] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
        >
          <p className="font-bold text-white">The Why Man · Anand Vallamsetla · San Francisco Bay Area, CA</p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/articles" className="hover:text-white">Articles</Link>
            <Link href="/talks" className="hover:text-white">Talks</Link>
            <Link href="/ai" className="hover:text-white">AI Guide</Link>
            <Link href="/crypto" className="hover:text-white">Crypto Guide</Link>
            <Link href="/open-source" className="hover:text-white">Open Source</Link>
            <Link href="/meet" className="hover:text-white">Meet</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
