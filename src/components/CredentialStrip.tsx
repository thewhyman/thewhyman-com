import React from 'react';

/**
 * Monochrome "Experience & affiliations" strip for the homepage hero.
 * Labeled as experience and affiliations on purpose: it lists where the work happened, it does not imply endorsement.
 * Google uses the authentic Simple Icons mark (CC0), stored locally at /brand/logos/google.svg.
 * No authentic public SVG exists for AI Fund, UC Berkeley Haas or ExponentialOS, so those are typographic wordmarks
 * (plain text in the site's own type), never an invented logo.
 */
export default function CredentialStrip() {
  return (
    <div data-testid="credential-strip" className="mx-auto max-w-3xl">
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-zinc-500">Experience &amp; affiliations</p>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-zinc-400">
        <li className="flex items-center gap-2" aria-label="AI Fund">
          <span className="text-xl font-extrabold tracking-tight">AI Fund</span>
        </li>
        <li className="flex items-center gap-2" aria-label="Google">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logos/google.svg" alt="" width={20} height={20} className="h-5 w-5 opacity-70 brightness-0 invert" />
          <span className="text-xl font-medium tracking-tight">Google</span>
        </li>
        <li className="flex items-baseline gap-2" aria-label="UC Berkeley Haas">
          <span className="font-serif text-xl font-semibold tracking-wide">UC Berkeley</span>
          <span className="text-sm font-bold uppercase tracking-[0.2em]">Haas</span>
        </li>
        <li className="flex items-center gap-2" aria-label="ExponentialOS">
          <span className="text-xl font-black tracking-tight">Exponential<span className="font-light">OS</span></span>
        </li>
      </ul>
    </div>
  );
}
