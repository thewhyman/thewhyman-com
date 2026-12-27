'use client';

import React from 'react';
import Link from 'next/link';
import ChannelIcon from './ChannelIcon';
import ShareBar from './ShareBar';
import { CHANNELS, GITHUB } from '@/data/channels';

/** The one site footer (rendered by the root layout, never per page): home + the 5 channels + Follow + Share. */
export default function SiteFooter() {
  return (
    <footer data-testid="site-footer" aria-label="Site footer" className="relative z-10 border-t border-[#3AA7AB]/25 bg-[#071a1d] px-5 py-12 text-zinc-300 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-lg font-extrabold text-white"><span className="text-[#68CFD2]">thewhyman.com</span> is home.</p>
            <p className="mt-1 text-sm text-[#9fc4c6]">Find me on:</p>
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-follow'))}
            className="w-fit rounded-full bg-[#68CFD2] px-6 py-2.5 text-sm font-extrabold text-[#0C262A] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Follow
          </button>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CHANNELS.map((c) => (
            <li key={c.id}>
              <a
                href={c.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-channel={c.id}
                className="group flex h-full items-start gap-3 rounded-xl border border-[#3AA7AB]/25 bg-[#0C262A]/60 p-3.5 transition-colors hover:border-[#68CFD2]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68CFD2]"
              >
                <ChannelIcon id={c.id} className="mt-0.5 h-5 w-5 shrink-0 text-[#68CFD2]" />
                <span className="flex flex-col">
                  <span className="text-sm font-bold text-white group-hover:text-[#68CFD2]">{c.label}</span>
                  <span className="text-xs leading-snug text-[#9fc4c6]">{c.sub}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-[#3AA7AB]/20 pt-6">
          <ShareBar heading="Know someone who'd like this? Share it" note="One click. No sign-up, nothing is sent to our servers." />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#3AA7AB]/20 pt-5 text-xs text-[#9fc4c6]">
          <span className="font-bold text-white">The Why Man · Anand Vallamsetla</span>
          <Link href="/resources" className="hover:text-white">Resources</Link>
          <Link href="/talks" className="hover:text-white">Talks</Link>
          <Link href="/meet" className="hover:text-white">Meet</Link>
          <a href="https://thewhyman.bio" target="_blank" rel="noopener noreferrer" className="hover:text-white">Contact Info</a>
          <a href={GITHUB.profileUrl} target="_blank" rel="noopener noreferrer" data-channel="github" className="inline-flex items-center gap-1.5 hover:text-white">
            <ChannelIcon id="github" className="h-4 w-4" /> GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
