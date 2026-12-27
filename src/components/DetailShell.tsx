import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import PageHeader from './PageHeader';

export type DetailProject = { title: string; period: string; role?: string; achievements: string[] };

const WORK_LINKS = [
  { key: 'build', label: 'Build', href: '/build-details' },
  { key: 'invent', label: 'Invent', href: '/invent-details' },
  { key: 'lead', label: 'Lead', href: '/lead-details' },
] as const;

/**
 * Shared shell for the three Selected Work detail pages: back link, compact header, content, a switcher to the other
 * two pieces of work, and ONE closing path to /meet. Server component; routes and anchors are unchanged.
 */
export default function DetailShell({
  current,
  title,
  sub,
  eyebrowExtra,
  ctaTitle = 'Want to talk about this work?',
  ctaBody = 'Pick a time that suits you. Recruiters, founders and advisory clients all start in the same place.',
  children,
}: {
  current: 'build' | 'invent' | 'lead';
  title: React.ReactNode;
  sub: React.ReactNode;
  eyebrowExtra?: string;
  ctaTitle?: string;
  ctaBody?: string;
  children: React.ReactNode;
}) {
  const label = WORK_LINKS.find((w) => w.key === current)!.label;
  return (
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8">
      <Link
        href="/#dimensions"
        className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-teal-300 transition-colors hover:bg-white/10"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Selected Work
      </Link>
      <PageHeader eyebrow={`Selected Work · ${label}${eyebrowExtra ? ` · ${eyebrowExtra}` : ''}`} title={title} sub={sub} />
      {children}

      <nav aria-label="More Selected Work" className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-sm">
        <span className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400">More Selected Work</span>
        {WORK_LINKS.filter((w) => w.key !== current).map((w) => (
          <Link key={w.key} href={w.href} className="font-bold text-teal-300 underline-offset-4 hover:text-white hover:underline">
            {w.label} →
          </Link>
        ))}
      </nav>

      <section aria-label="Next step" className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-teal-500/30 bg-teal-500/[0.06] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold text-white">{ctaTitle}</h2>
          <p className="mt-1 text-sm leading-relaxed text-zinc-300">{ctaBody}</p>
        </div>
        <Link href="/meet" className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-teal-500 px-6 text-xs font-black uppercase tracking-widest text-black transition-colors hover:bg-emerald-400">
          Book a meeting <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}

/** One project: period, title, role, the first two facts visible, the rest behind a native <details> (all facts stay in the DOM). */
export function ProjectCard({ p, preview = 2 }: { p: DetailProject; preview?: number }) {
  const head = p.achievements.slice(0, preview);
  const rest = p.achievements.slice(preview);
  return (
    <article className="glass-card flex flex-col border-white/10 p-5 transition-colors hover:border-teal-500/40">
      <div className="mb-2 w-fit rounded bg-teal-400/10 px-2 py-0.5 text-xs font-bold uppercase tracking-widest text-teal-200">{p.period}</div>
      <h3 className="text-lg font-bold leading-snug tracking-tight text-white [text-wrap:balance]">{p.title}</h3>
      {p.role && <p className="mt-0.5 text-sm italic text-zinc-400">{p.role}</p>}
      <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-zinc-300 marker:text-teal-400/60">
        {head.map((a, i) => <li key={i}>{a}</li>)}
      </ul>
      {rest.length > 0 && (
        <details className="group mt-2">
          <summary className="w-fit cursor-pointer list-none rounded-full border border-teal-500/30 px-3 py-1 text-xs font-bold text-teal-300 hover:border-teal-300 hover:text-white [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show {rest.length} more</span>
            <span className="hidden group-open:inline">Show less</span>
          </summary>
          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-zinc-300 marker:text-teal-400/60">
            {rest.map((a, i) => <li key={i}>{a}</li>)}
          </ul>
        </details>
      )}
    </article>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 mt-12 text-xs font-black uppercase tracking-[0.22em] text-teal-300">{children}</h2>;
}
