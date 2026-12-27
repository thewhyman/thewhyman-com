'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Presentation, Play } from 'lucide-react';
import Link from 'next/link';
import { talks, type Talk } from '@/data/talks';
import InlineSubscribe from '../../components/InlineSubscribe';
import ResourceSubNav from '../../components/hubs/ResourceSubNav';
import RelatedRail from '../../components/hubs/RelatedRail';
import { resourceImage } from '@/data/resourceImage';

/** One talk card: same surface, padding, accent and hover as the Articles cards, so Writing & Talks reads as one section. */
function TalkCard({ talk, i }: { talk: Talk; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
      className="glass-card group flex flex-col overflow-hidden border-white/5 p-0 transition-all hover:border-teal-500/30"
    >
      <Link href={`/talks/${talk.slug}`} tabIndex={-1} aria-hidden="true" className="relative block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={resourceImage(talk.videoUrl) ?? `/talks/${talk.slug}.png`} alt="" width={1280} height={720} loading="lazy" decoding="async" className="aspect-video w-full border-b border-white/5 object-cover" />
        {talk.videoUrl && (
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 ring-1 ring-white/40"><Play className="ml-0.5 h-5 w-5 fill-white text-white" /></span>
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-[10px] font-black uppercase tracking-widest text-teal-400">{talk.date}</div>
          <ArrowUpRight className="h-4 w-4 text-zinc-700 transition-colors group-hover:text-teal-400" />
        </div>
        <h3 className="mb-2 text-base font-bold leading-snug text-white transition-colors group-hover:text-teal-300">{talk.title}</h3>
        <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-zinc-500">{talk.event}</div>
        <p className="mb-6 line-clamp-3 flex-1 text-xs leading-relaxed text-zinc-500">{talk.description}</p>
        <Link
          href={`/talks/${talk.slug}`}
          className="flex h-10 items-center gap-2 self-start rounded-lg border border-teal-500/20 bg-teal-500/10 px-6 text-[11px] font-black uppercase tracking-widest text-teal-400 transition-all hover:bg-teal-500/20"
        >
          View Talk <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function TalksIndexPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-5 pb-24 pt-32 text-zinc-100 sm:px-8">
      <div className="pointer-events-none absolute -left-1/4 top-0 h-[800px] w-[800px] rounded-full bg-teal-500/10 blur-[120px]" />
      <section className="relative z-10 mx-auto max-w-screen-xl">
        <div className="mb-6 w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">
          THE WHY MAN • WRITING &amp; TALKS
        </div>
        <h1 className="mb-6 text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">TALKS</h1>
        <p className="mb-10 max-w-2xl text-xl leading-relaxed text-zinc-400">
          Presentations and keynotes on agentic systems, applied AI, sovereignty, and the future of work.
        </p>

        <ResourceSubNav current="talks" className="mb-14" />

        <div className="mb-8 flex items-center gap-2">
          <Presentation className="h-3 w-3 text-teal-400" />
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">Keynotes &amp; sessions</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {talks.slice(0, 3).map((talk, i) => <TalkCard key={talk.slug} talk={talk} i={i} />)}
        </div>

        {talks.length > 3 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {talks.slice(3).map((talk, i) => <TalkCard key={talk.slug} talk={talk} i={i} />)}
          </div>
        )}

        <InlineSubscribe />

        <RelatedRail current="talks" className="mt-20" />
      </section>
    </main>
  );
}
