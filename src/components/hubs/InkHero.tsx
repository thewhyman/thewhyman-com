import React from 'react';

/**
 * "Direction B Ink" hero card: ink panel (#0C262A), teal ring + question mark motif,
 * white headline with a #68CFD2 second line, spaced-caps subline, and The Why Man logo tile.
 * Server component — no JS needed.
 */
export default function InkHero({
  eyebrow,
  lineOne,
  lineTwo,
  sub,
  tagline,
}: {
  eyebrow?: string;
  lineOne: string;
  lineTwo: string;
  sub: string;
  tagline?: string;
}) {
  return (
    <header
      className="relative overflow-hidden rounded-3xl border border-[#3AA7AB]/25 shadow-[0_30px_80px_-30px_rgba(58,167,171,0.35)]"
      style={{ background: 'radial-gradient(120% 120% at 20% 0%, #12343a 0%, #0C262A 55%, #091d20 100%)' }}
    >
      {/* ring + question mark motif */}
      <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -right-16 -top-20 h-[22rem] w-[22rem] sm:h-[28rem] sm:w-[28rem] opacity-90">
        <circle cx="200" cy="200" r="170" fill="none" stroke="#3AA7AB" strokeWidth="9" />
        <path d="M150 150c0-30 22-52 52-52 31 0 52 21 52 47 0 22-13 33-27 45-12 10-21 19-21 38" fill="none" stroke="#3AA7AB" strokeWidth="26" strokeLinecap="round" />
        <circle cx="206" cy="292" r="15" fill="#3AA7AB" />
      </svg>

      <div className="relative z-10 px-6 pb-8 pt-10 sm:px-12 sm:pb-12 sm:pt-16">
        {eyebrow && <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.3em] text-[#68CFD2]/80">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
          {lineOne}
          <br />
          <span className="text-[#68CFD2]">{lineTwo}</span>
        </h1>
        <div className="mt-7 h-[3px] w-14 bg-[#3AA7AB]" />
        <p className="mt-5 max-w-2xl text-[13px] font-bold uppercase leading-relaxed tracking-[0.18em] text-[#9fc4c6] sm:text-sm">{sub}</p>
        {tagline && <p className="mt-3 text-sm text-[#9fc4c6]/70">{tagline}</p>}

        <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-[#3AA7AB]/30 pt-6">
          <div className="flex items-center gap-4">
            {/* white tile: the official logo is a white-background raster; centered copy trimmed to its content box */}
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-2 sm:h-24 sm:w-24">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/twm-logo-centered.png" width={512} height={512} alt="The Why Man" className="h-full w-full object-contain" />
            </span>
            <div className="text-sm font-semibold text-[#68CFD2]">The Why Man</div>
          </div>
          <div className="text-right">
            <div className="text-xs font-extrabold uppercase tracking-[0.25em] text-white sm:text-sm">Anand Vallamsetla</div>
            <div className="mt-1 text-sm font-bold text-[#3AA7AB]">@thewhyman</div>
          </div>
        </div>
      </div>
    </header>
  );
}
