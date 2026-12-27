import React from 'react';

/**
 * Compact proof bar for the homepage hero, sitting directly under the Experience & affiliations strip.
 * Every figure is checked against data/canonical.json (keyMetricsTripwire): never round up, never add a figure
 * that is not there. `hackathons` reads "10" (canonical says "10+"; a floor, not an inflation).
 */
export const PROOF_STATS = [
  { value: '26', label: 'years in software' },
  { value: '17', label: 'years leading eng teams' },
  { value: '$500M+', label: 'ROI at Google (six tracks)' },
  { value: '~500', label: "PRs in 8 weeks at Andrew Ng's AI Fund" },
  { value: '1,500+', label: 'Fortune 500 execs taught, UC Berkeley' },
  { value: '10', label: 'AI + blockchain hackathon wins' },
] as const;

export default function ProofBar() {
  return (
    <ul
      data-testid="proof-bar"
      className="mx-auto mt-8 grid w-full max-w-5xl grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
    >
      {PROOF_STATS.map((s) => (
        <li key={s.value + s.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center">
          <div className="text-2xl font-black leading-none text-teal-400 sm:text-[1.7rem]">{s.value}</div>
          <div className="mt-1.5 text-[11px] leading-snug text-zinc-400">{s.label}</div>
        </li>
      ))}
    </ul>
  );
}
