import React from 'react';

/**
 * Monochrome "Experience & affiliations" strip for the homepage hero.
 * Labeled as experience and affiliations on purpose: it lists where the work happened, it does not imply endorsement.
 *
 * All marks are stored locally under /brand/logos and rendered through one CSS filter (brightness-0 invert + opacity)
 * so the strip reads as a single muted monochrome row:
 *  - ai-fund.svg: official AI Fund logo, https://aifund.ai/wp-content/uploads/2025/02/AF_Logo_FC.svg
 *  - berkeley-haas.svg: Berkeley Haas wordmark, Wikimedia Commons File:Berkeley_Haas_wordmark.svg
 *    (metadata and editor attributes stripped; paths only, no scripts or external references)
 *  - google.svg: Google "G" from Simple Icons (CC0), paired with the word Google
 *  - exponentialos.svg: the rounded-square "X" from exponentialos.io's own favicon, redrawn as a text-free monochrome
 *    mark, paired with the site's own "Exponential OS" nav wordmark text.
 * Where a mark carries no organization name (Google G, ExponentialOS X), the name is set beside it as text.
 */
const MARK = 'opacity-60 brightness-0 invert';

export default function CredentialStrip() {
  return (
    <div data-testid="credential-strip" className="mx-auto max-w-3xl">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-zinc-400">Experience &amp; affiliations</p>
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12 text-zinc-400">
        <li aria-label="AI Fund">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logos/ai-fund.svg" alt="" width={111} height={36} className={`h-9 w-auto ${MARK}`} />
        </li>
        <li className="flex items-center gap-2" aria-label="Google">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logos/google.svg" alt="" width={20} height={20} className={`h-5 w-5 ${MARK}`} />
          <span className="text-xl font-medium tracking-tight opacity-80">Google</span>
        </li>
        <li className="flex items-center gap-2" aria-label="UC Berkeley Haas">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">UC</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logos/berkeley-haas.svg" alt="" width={116} height={24} className={`h-6 w-auto ${MARK}`} />
        </li>
        <li className="flex items-center gap-2" aria-label="ExponentialOS">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logos/exponentialos.svg" alt="" width={24} height={24} className={`h-6 w-6 ${MARK}`} />
          <span className="text-xl font-bold tracking-tight opacity-80">Exponential OS</span>
        </li>
      </ul>
    </div>
  );
}
