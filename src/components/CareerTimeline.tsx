import React from 'react';

/**
 * "Where I have worked": the whole career arc in one scan. Role, years, scope, regulated delivery.
 * Facts are checked against data/canonical.json. Deck-only claims that canonical does not carry were dropped
 * (5 design partners, ~15x fewer tokens, Above & Beyond award, VP award). ExponentialOS stays outcome-level
 * per _publicationBoundaries (no enforcement mechanisms).
 */
type Stop = { year: string; org: string; role: string; scope: string[]; tag?: string; tone?: 'teal' | 'amber' | 'emerald' };

export const CAREER_STOPS: Stop[] = [
  {
    year: '2009',
    org: 'Trellis',
    role: 'Manager, Solutions Architecture',
    scope: ['Sole architecture leader, 6 senior architects', '50+ engineers influenced'],
    tag: 'FISMA/NIST · PCI',
  },
  {
    year: '2013',
    org: '21CT',
    role: 'Director, Product & Engineering',
    scope: ['Team of 15, Texas HHS/OIG customer', 'Investigations 2 years to 90 days'],
    tag: 'HIPAA',
  },
  {
    year: '2015',
    org: 'Charles Schwab',
    role: 'Technical Director',
    scope: ['Largest internal PaaS; trading and compliance platforms', '$10M+ saved, 99.99% availability'],
    tag: 'Regulated fintech',
  },
  {
    year: '2019',
    org: 'Google',
    role: 'Senior SWE Manager',
    scope: ['Six engineering tracks, ~$40B portfolio', '$500M+ ROI'],
    tag: 'Google-scale',
  },
  {
    year: '2026',
    org: 'AI Fund',
    role: 'Engineer in Residence',
    scope: ["Andrew Ng's venture studio, May to Jul", 'Two product bets shipped; one stopped on evidence'],
    tone: 'amber',
  },
  {
    year: 'Now',
    org: 'ExponentialOS',
    role: 'Founder',
    scope: ['Multi-agent harness with cost routing', 'In daily production use'],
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
    <section id="career" data-testid="career-timeline" className="scroll-mt-20 relative z-10 px-8 pt-16">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-[10px] font-black text-teal-400 tracking-[0.3em] uppercase mb-2 text-center">WHERE I HAVE WORKED</div>
        <p className="text-center text-sm text-zinc-500 mb-8">Role, scope, and the regulated systems I delivered</p>
        <ol className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {CAREER_STOPS.map((s) => (
            <li key={s.org} className="glass-card flex flex-col p-4 border-white/5">
              <div className="text-[11px] font-black tracking-[0.2em] text-zinc-500">{s.year}</div>
              <div className={`mt-1 text-lg font-bold leading-tight ${TONE[s.tone ?? 'teal']}`}>{s.org}</div>
              <div className="mt-0.5 text-xs text-zinc-400">{s.role}</div>
              <ul className="mt-3 flex-1 space-y-1 text-[13px] leading-snug text-zinc-300">
                {s.scope.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {s.tag && (
                <span className="mt-3 self-start rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-300">
                  {s.tag}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
