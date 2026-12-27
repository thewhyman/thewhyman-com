import React from 'react';

/**
 * "Where I have worked": the whole career arc in one scan. Role, years, scope, regulated delivery.
 * Content follows the approved intro-deck career slide, checked against the canonical
 * identity/experience-history.md (AI Fund: 5 design partners, corrected 2026-12-17) and the xOS one-pager.
 * ExponentialOS stays outcome-level per _publicationBoundaries (no enforcement mechanisms).
 */
type Stop = {
  year: string;
  org: string;
  role: string;
  scope: string[];
  tags?: string[];
  tone?: 'teal' | 'amber' | 'emerald';
};

export const CAREER_STOPS: Stop[] = [
  {
    year: '2009',
    org: 'Trellis',
    role: 'Manager, Solutions Architecture',
    scope: ['Built team 0→1', '~50 engineers influenced', 'Led FISMA + PCI'],
    tags: ['FISMA/NIST · PCI', 'Above & Beyond Award'],
  },
  {
    year: '2013',
    org: '21CT',
    role: 'Director, Product & Engineering',
    scope: ['HIPAA system delivery', 'Team of 15', 'Texas HHS customer'],
    tags: ['HIPAA', 'Be the Change Award'],
  },
  {
    year: '2015',
    org: 'Charles Schwab',
    role: 'Technical Director',
    scope: ['Fintech platform', 'Trading, compliance', 'Millions of transactions/day'],
    tags: ['Fintech', '$10M+ saved, 99.99% availability'],
  },
  {
    year: '2019',
    org: 'Google',
    role: 'Senior SWE Manager',
    scope: ['Google-scale software', '6 tracks, $500M+ ROI', 'Vendor-partner pods'],
    tags: ['Google Scaled Solutions', 'VP + CEO awards'],
  },
  {
    year: '2026',
    org: 'AI Fund',
    role: 'Engineer in Residence',
    scope: ['5 design partners', 'Shipped to production', 'A/B + usage data'],
    tags: ['Andrew Ng (Google Brain, Coursera)'],
    tone: 'amber',
  },
  {
    year: 'Now',
    org: 'ExponentialOS',
    role: 'Founder',
    scope: ['Cost routing', 'No vendor lock-in', 'Patent filed'],
    tags: ['~15x fewer LLM tokens', 'Bugs caught pre-ship'],
    tone: 'emerald',
  },
];

const TONE = {
  teal: 'text-teal-400',
  amber: 'text-amber-400',
  emerald: 'text-emerald-400',
} as const;

export default function CareerTimeline() {
  return (
    <section id="experience" data-testid="career-timeline" className="scroll-mt-24 relative z-10 px-8 pt-16">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-[10px] font-black text-teal-400 tracking-[0.3em] uppercase mb-2 text-center">WHERE I HAVE WORKED</div>
        <h2 className="text-center text-4xl font-bold leading-tight text-white mb-3">Experience</h2>
        <p className="text-center text-sm text-zinc-400 mb-8">Role, scope, and the regulated systems I delivered</p>
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {CAREER_STOPS.map((s) => (
            <li key={s.org} className="glass-card flex flex-col p-4 border-white/5">
              <div className="text-[11px] font-black tracking-[0.2em] text-zinc-400">{s.year}</div>
              <div className={`mt-1 text-lg font-bold leading-tight ${TONE[s.tone ?? 'teal']}`}>{s.org}</div>
              <div className="mt-0.5 text-xs text-zinc-300">{s.role}</div>
              <ul className="mt-3 flex-1 space-y-1 text-[13px] leading-snug text-zinc-300">
                {s.scope.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {s.tags && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
        <p
          data-testid="earlier-venture-note"
          className="mx-auto mt-4 max-w-none rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-center text-[13px] leading-snug text-zinc-400"
        >
          <span className="font-semibold text-zinc-300">Earlier venture:</span> Co-Founder &amp; CTO, LetMeTop (2010–2012)
          {' '}— built an offline-first adaptive learning platform for IIT aspirants.
        </p>
      </div>
    </section>
  );
}
