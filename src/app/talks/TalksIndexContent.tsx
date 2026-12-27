'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Presentation, Play } from 'lucide-react';
import Link from 'next/link';
import { talks, type Talk } from '@/data/talks';
import PageHeader from '../../components/PageHeader';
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
      className="glass-card group flex flex-col overflow-hidden border-white/10 p-0 transition-all hover:border-teal-500/30"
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
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-xs font-bold uppercase tracking-widest text-teal-300">{talk.date}</div>
          <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-teal-300" />
        </div>
        <h3 className="mb-2 text-base font-bold leading-snug text-white transition-colors group-hover:text-teal-300">{talk.title}</h3>
        <div className="mb-3 text-xs font-bold uppercase tracking-widest text-zinc-400">{talk.event}</div>
        <p className="mb-5 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-300">{talk.description}</p>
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
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8">
      <PageHeader
        eyebrow="The Why Man · Writing & Talks"
        title="Talks"
        sub="Presentations and keynotes on agentic systems, applied AI, sovereignty and the future of work."
      />
      <ResourceSubNav current="talks" className="mb-10" />

      <h2 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-teal-300">
        <Presentation className="h-3.5 w-3.5" aria-hidden="true" /> Keynotes &amp; sessions
      </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {talks.slice(0, 3).map((talk, i) => <TalkCard key={talk.slug} talk={talk} i={i} />)}
        </div>

        {talks.length > 3 && (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {talks.slice(3).map((talk, i) => <TalkCard key={talk.slug} talk={talk} i={i} />)}
          </div>
        )}

        <InlineSubscribe className="mb-0 mt-10" />

        <RelatedRail current="talks" className="mt-14" />
    </main>
  );
}
