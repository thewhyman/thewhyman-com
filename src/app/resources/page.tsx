import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mic, PenLine } from 'lucide-react';
import FollowButton from '@/components/FollowButton';
import HubCard from '@/components/hubs/HubCard';
import { ARTICLES } from '@/data/articles';
import { talks } from '@/data/talks';
import { resourceImage } from '@/data/resourceImage';
import OpenSourceHashRedirect from '@/components/OpenSourceHashRedirect';

// Original Google Slides decks behind each Guide. Each stays attached to its OWN guide, never shared between them.
const AI_DECK = { title: 'AI Resources deck', viewUrl: 'https://docs.google.com/presentation/d/15IxsbAc0x_dOALrvXwgNxY7Kc67U4sunudrVTYAD5gs/edit' };
const CRYPTO_DECK = { title: 'Blockchain Resources deck', viewUrl: 'https://docs.google.com/presentation/d/1t7uV8uUH1p3pMirrqQgG-87_YN1NCH7dulpjKD4K5u0/edit' };

const EYEBROW = 'text-[10px] font-black uppercase tracking-[0.3em] text-teal-400';
const MORE = 'flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-zinc-500 transition-colors hover:text-teal-400';

/**
 * Explore hub (route stays /resources so old backlinks never 404). Two clearly separated bands:
 *   WRITING & TALKS: what I produced (Articles, Talks)
 *   GUIDES: curated references from others, with the AI Guide and the Crypto Guide kept completely separate.
 * Old fragment anchors keep working: #articles, #talks stay here; #open-source forwards to /open-source (Products).
 */
export default function ExplorePage() {
  const latest = ARTICLES.slice(0, 3);
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-5 pb-24 pt-32 text-zinc-100 sm:px-8">
      <div className="pointer-events-none absolute -left-1/4 top-0 h-[800px] w-[800px] rounded-full bg-teal-500/10 blur-[120px]" />
      <section className="relative z-10 mx-auto max-w-screen-xl">
        <div className="mb-6 w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">
          THE WHY MAN • EXPLORE
        </div>
        <h1 className="mb-6 text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">EXPLORE</h1>
        <p className="mb-16 max-w-2xl text-xl leading-relaxed text-zinc-400">
          Two things live here: what I have written and spoken, and the guides I curate from other people&apos;s work.
        </p>

        {/* ── WRITING & TALKS: produced content ───────────────────────────── */}
        <section aria-labelledby="writing-talks" className="mb-24">
          <h2 id="writing-talks" className="text-3xl font-black tracking-tight text-white md:text-4xl">Writing &amp; Talks</h2>
          <p className="mt-2 mb-12 max-w-2xl text-zinc-400">What I have produced: my articles and my talks.</p>

          <div id="articles" className="mb-16 scroll-mt-28">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2"><PenLine className="h-3 w-3 text-teal-400" /><h3 className={EYEBROW}>Articles</h3></div>
              <Link href="/articles" className={MORE}>All articles <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
            <ul className="divide-y divide-white/5 rounded-2xl border border-white/5 bg-white/[0.02]">
              {latest.map((a) => (
                <li key={a.url}>
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 px-5 py-4">
                    <span>
                      <span className="block text-[10px] font-black uppercase tracking-widest text-teal-400">{a.date}</span>
                      <span className="mt-1 block text-sm font-bold leading-snug text-white group-hover:text-teal-300">{a.title}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 group-hover:text-teal-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div id="talks" className="mb-16 scroll-mt-28">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2"><Mic className="h-3 w-3 text-teal-400" /><h3 className={EYEBROW}>Talks</h3></div>
              <Link href="/talks" className={MORE}>All talks <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {talks.map((t) => (
                <Link key={t.slug} href={`/talks/${t.slug}`} className="glass-card group flex flex-col overflow-hidden border-white/5 p-0 transition-all hover:border-teal-500/30">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={resourceImage(t.videoUrl) ?? `/talks/${t.slug}.png`} alt={t.title} width={1280} height={720} loading="lazy" decoding="async" className="aspect-video w-full border-b border-white/5 object-cover" />
                  <div className="p-5">
                    <div className="mb-2 text-[10px] font-black uppercase tracking-widest text-teal-400">{t.date}</div>
                    <h4 className="text-sm font-bold leading-snug text-white transition-colors group-hover:text-teal-300">{t.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Old #open-source backlinks: Open Source now lives under Products at /open-source. */}
          <div id="open-source" className="scroll-mt-28">
            <OpenSourceHashRedirect />
            <Link href="/open-source" className="glass-card group flex items-center justify-between gap-4 border-white/5 p-5 transition-all hover:border-teal-500/30">
              <span>
                <span className="block text-[10px] font-black uppercase tracking-widest text-teal-400">Products</span>
                <span className="mt-1 block text-sm font-bold text-white group-hover:text-teal-300">Open source (Co-Dialectic) now lives under Products</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 group-hover:text-teal-400" />
            </Link>
          </div>
        </section>

        {/* ── GUIDES: curated references, AI and Crypto kept separate ─────── */}
        <section aria-labelledby="guides" className="mb-8 border-t border-white/10 pt-16">
          <h2 id="guides" className="text-3xl font-black tracking-tight text-white md:text-4xl">Guides</h2>
          <p className="mt-2 mb-10 max-w-2xl text-zinc-400">Curated references from across the field, kept as two separate guides.</p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <HubCard hub="ai" />
              <p className="mt-3 text-xs text-zinc-500">
                Original deck:{' '}
                <a href={AI_DECK.viewUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-teal-400">{AI_DECK.title} ↗</a>
              </p>
            </div>
            <div>
              <HubCard hub="crypto" />
              <p className="mt-3 text-xs text-zinc-500">
                Original deck:{' '}
                <a href={CRYPTO_DECK.viewUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-teal-400">{CRYPTO_DECK.title} ↗</a>
              </p>
            </div>
          </div>
        </section>

        <FollowButton className="mt-16" />
      </section>
    </main>
  );
}
