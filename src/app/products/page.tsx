import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { NAVBAR_EXTERNAL_LINKS } from '@/data/navbarExternalLinks';

const PRODUCTS = NAVBAR_EXTERNAL_LINKS.products;

/** Products overview hub. Items come from the same data file as the nav dropdown, so the two never drift. */
export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8">
      <PageHeader
        eyebrow="The Why Man · Products"
        title="Products"
        sub="ExponentialOS and open source: tools for careers, teams and the way you work with AI."
      />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2" data-testid="products-list">
          {PRODUCTS.map((p) => {
            const cls = `glass-card group flex h-full flex-col gap-2 border-white/10 p-5 transition-all hover:border-teal-500/30 `;
            const body = (
              <>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-black text-white transition-colors group-hover:text-teal-300">{p.label}</h2>
                  {p.badge && (
                    <span className="rounded-full border border-teal-400/40 bg-teal-400/10 px-2 py-0.5 text-[10px] font-black uppercase leading-none tracking-[0.15em] text-teal-200">{p.badge}</span>
                  )}
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                </div>
                <p className="text-sm leading-relaxed text-zinc-300">{p.sub}</p>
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
    </main>
  );
}
