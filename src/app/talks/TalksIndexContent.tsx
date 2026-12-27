'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Presentation, ChevronRight, Play } from 'lucide-react';
import Link from 'next/link';
import { talks } from '@/data/talks';
import InlineSubscribe from '../../components/InlineSubscribe';
import ResourceSubNav from '../../components/hubs/ResourceSubNav';
import RelatedRail from '../../components/hubs/RelatedRail';
import { resourceImage } from '@/data/resourceImage';

export default function TalksIndexPage() {
  return (
    <main className="relative min-h-screen pt-24 pb-20 px-6 overflow-hidden bg-[#050505] text-zinc-100">
      <div className="absolute top-0 -left-1/4 w-[800px] h-[800px] bg-blue-500/8 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -right-1/4 w-[600px] h-[600px] bg-teal-500/8 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <section className="relative z-10 pt-20 pb-16 px-8 max-w-screen-xl mx-auto">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mb-10 text-[11px] font-black text-zinc-600 uppercase tracking-widest"
        >
          <Link href="/" className="hover:text-teal-400 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-blue-400">Talks</span>
        </motion.div>

        {/* Header badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-blue-400 tracking-[0.3em] uppercase w-fit"
        >
          <Presentation className="w-3 h-3" />
          THE WHY MAN · TALKS
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[0.9]"
        >
          TALKS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl text-xl text-zinc-400 mb-10 leading-relaxed"
        >
          Presentations and keynotes on agentic systems, applied AI, sovereignty,
          and the future of work.
        </motion.p>

        <ResourceSubNav current="talks" className="mb-14" />

        {/* Talks grid: first pair, subscribe card at the natural break, then the rest */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {talks.slice(0, 2).map((talk, i) => (
            <motion.div
              key={talk.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="glass-card p-0 overflow-hidden border-white/5 hover:border-blue-500/30 transition-all flex flex-col"
            >
              <Link href={`/talks/${talk.slug}`} tabIndex={-1} aria-hidden="true" className="relative block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resourceImage(talk.videoUrl) ?? `/talks/${talk.slug}.png`} alt="" width={1280} height={720} loading="lazy" decoding="async" className="aspect-video w-full object-cover border-b border-white/5" />
                {talk.videoUrl && (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 ring-1 ring-white/40"><Play className="ml-0.5 h-5 w-5 fill-white text-white" /></span>
                  </span>
                )}
              </Link>
              <div className="p-8 flex flex-col flex-1">
              <div className="text-[10px] font-black text-blue-400 tracking-[0.3em] uppercase mb-4">
                {talk.event}
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
                {talk.title}
              </h3>
              <div className="text-[11px] font-black text-zinc-500 tracking-widest uppercase mb-4">
                {talk.date}
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8 line-clamp-2 flex-1">
                {talk.description}
              </p>
              <Link
                href={`/talks/${talk.slug}`}
                className="self-start flex items-center gap-2 h-10 px-6 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[11px] font-black text-blue-400 hover:bg-blue-500/20 transition-all uppercase tracking-widest"
              >
                View Talk <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <InlineSubscribe />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {talks.slice(2).map((talk, i) => (
            <motion.div
              key={talk.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="glass-card p-0 overflow-hidden border-white/5 hover:border-blue-500/30 transition-all flex flex-col"
            >
              <Link href={`/talks/${talk.slug}`} tabIndex={-1} aria-hidden="true" className="relative block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resourceImage(talk.videoUrl) ?? `/talks/${talk.slug}.png`} alt="" width={1280} height={720} loading="lazy" decoding="async" className="aspect-video w-full object-cover border-b border-white/5" />
                {talk.videoUrl && (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 ring-1 ring-white/40"><Play className="ml-0.5 h-5 w-5 fill-white text-white" /></span>
                  </span>
                )}
              </Link>
              <div className="p-8 flex flex-col flex-1">
              <div className="text-[10px] font-black text-blue-400 tracking-[0.3em] uppercase mb-4">
                {talk.event}
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
                {talk.title}
              </h3>
              <div className="text-[11px] font-black text-zinc-500 tracking-widest uppercase mb-4">
                {talk.date}
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8 line-clamp-2 flex-1">
                {talk.description}
              </p>
              <Link
                href={`/talks/${talk.slug}`}
                className="self-start flex items-center gap-2 h-10 px-6 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[11px] font-black text-blue-400 hover:bg-blue-500/20 transition-all uppercase tracking-widest"
              >
                View Talk <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <RelatedRail current="talks" className="mt-16" />
      </section>
    </main>
  );
}
