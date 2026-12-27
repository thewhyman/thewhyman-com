import React from 'react';

/**
 * One compact header for every subpage (Articles, Talks, AI/Crypto Guides, Products, Open Source, Selected Work):
 * eyebrow pill, balanced H1, one-line subtitle. Same sizes everywhere so pages read as one site.
 * Server component; no JS.
 */
export default function PageHeader({
  eyebrow,
  title,
  sub,
  badge,
  className = '',
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  badge?: string;
  className?: string;
}) {
  return (
    <header className={`mb-8 ${className}`}>
      <div className="mb-4 flex w-fit max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300 sm:tracking-[0.25em]">
        {eyebrow}
        {badge && <span className="rounded-full border border-teal-400/40 bg-teal-400/10 px-2 py-0.5 text-[10px] leading-none tracking-[0.15em] text-teal-200">{badge}</span>}
      </div>
      <h1 className="max-w-4xl text-4xl font-black leading-[1.05] tracking-tight text-white [text-wrap:balance] sm:text-5xl">{title}</h1>
      {sub && <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-300 [text-wrap:pretty] sm:text-lg">{sub}</p>}
    </header>
  );
}
