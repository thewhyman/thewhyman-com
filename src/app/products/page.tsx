import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import FollowButton from '@/components/FollowButton';
import { NAVBAR_EXTERNAL_LINKS } from '@/data/navbarExternalLinks';

const PRODUCTS = NAVBAR_EXTERNAL_LINKS.products;

/** Products overview hub. Items come from the same data file as the nav dropdown, so the two never drift. */
export default function ProductsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-5 pb-24 pt-32 text-zinc-100 sm:px-8">
      <div className="pointer-events-none absolute -left-1/4 top-0 h-[800px] w-[800px] rounded-full bg-teal-500/10 blur-[120px]" />
      <section className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-6 w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">
          THE WHY MAN • PRODUCTS
        </div>
        <h1 className="mb-6 text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">PRODUCTS</h1>
        <p className="mb-12 max-w-2xl text-xl leading-relaxed text-zinc-400">
          ExponentialOS and open source: tools for careers, teams and the way you work with AI.
        </p>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2" data-testid="products-list">
          {PRODUCTS.map((p) => {
            const cls = `glass-card group flex h-full flex-col gap-2 border-white/5 p-6 transition-all hover:border-teal-500/30 ${p.badge ? 'ring-1 ring-amber-400/30' : ''}`;
            const body = (
              <>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-black text-white transition-colors group-hover:text-teal-300">{p.label}</h2>
                  {p.badge && (
                    <span className="rounded-full border border-amber-400/60 bg-amber-400/15 px-2 py-0.5 text-[10px] font-black uppercase leading-none tracking-[0.15em] text-amber-300">{p.badge}</span>
                  )}
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                </div>
                <p className="leading-relaxed text-zinc-400">{p.sub}</p>
                {p.external && <p className="break-all text-xs text-zinc-400">{p.href.replace(/^https:\/\//, '')}</p>}
              </>
            );
            return (
              <li key={p.label} className={p.badge ? 'sm:col-span-2' : undefined}>
                {p.external ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
                ) : (
                  <Link href={p.href} className={cls}>{body}</Link>
                )}
              </li>
            );
          })}
        </ul>

        <FollowButton className="mt-16" />
      </section>
    </main>
  );
}
