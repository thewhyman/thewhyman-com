import React from 'react';
import Link from 'next/link';

/**
 * Compact proof bar for the homepage hero, sitting directly under the Experience & affiliations strip.
 * Every figure is checked against data/canonical.json (keyMetricsTripwire): never round up, never add a figure
 * that is not there. `hackathons` reads "10" (canonical says "10+"; a floor, not an inflation).
 */
export const PROOF_STATS: ReadonlyArray<{ value: string; label: string; href?: string }> = [
  { value: '26 / 17', label: 'yrs software / leading eng teams' },
  { value: '$500M+', label: 'ROI at Google (six tracks)' },
  { value: '~500', label: "PRs in 8 weeks at Andrew Ng's AI Fund" },
  { value: '1,500+', label: 'Fortune 500 execs taught, UC Berkeley' },
  { value: '10', label: 'AI + blockchain hackathon wins' },
  { value: 'OSS', label: 'Java/JAXB, Spring Integration & Co-Dialectic', href: '/open-source' },
];

export default function ProofBar() {
  return (
    <ul
      data-testid="proof-bar"
      className="mx-auto mt-6 grid w-full max-w-5xl grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
    >
      {PROOF_STATS.map((s) => {
        const inner = (
          <>
            <div className="whitespace-nowrap text-2xl font-black leading-none text-teal-400 sm:text-[1.7rem]">{s.value}</div>
            <div className="mt-1.5 text-xs leading-snug text-zinc-300">{s.label.split('Co-Dialectic').flatMap((part, i, a) => i < a.length - 1 ? [part, <span key={i} className="whitespace-nowrap">Co-Dialectic</span>] : [part])}</div>
          </>
        );
        const tile = 'block h-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center';
        return (
          <li key={s.value + s.label}>
            {s.href ? (
              <Link href={s.href} className={`${tile} transition-colors hover:border-teal-500/40 hover:bg-white/[0.06]`}>{inner}</Link>
            ) : (
              <div className={tile}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
