'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, PenLine } from 'lucide-react';
import type { Article, PinnedPost } from '@/data/articles';

/** Substack post thumbnail with a clean tile fallback (never a broken image). */
function ArticleImage({ src }: { src?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div aria-hidden="true" className="-mx-6 -mt-6 mb-5 flex aspect-video items-center justify-center rounded-t-[inherit] border-b border-white/5 bg-gradient-to-br from-[#0f2f34] to-[#071a1d]">
        <PenLine className="w-8 h-8 text-teal-400/60" />
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" onError={() => setFailed(true)} className="-mx-6 -mt-6 mb-5 aspect-video w-[calc(100%+3rem)] max-w-none rounded-t-[inherit] border-b border-white/5 bg-zinc-900 object-cover" />
  );
}

export function ArticleCard({ post, i = 0 }: { post: Article; i?: number }) {
  return (
    <motion.a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
      className="glass-card p-6 group hover:border-teal-500/30 transition-all border-white/10 flex flex-col"
    >
      <ArticleImage src={post.image} />
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs font-bold text-teal-300 tracking-widest uppercase">{post.date}</div>
        <ArrowUpRight className="w-4 h-4 text-zinc-700 group-hover:text-teal-400 transition-colors" />
      </div>
      <h3 className="text-base font-bold text-white leading-snug mb-2 group-hover:text-teal-300 transition-colors">{post.title}</h3>
      <p className="text-sm text-zinc-300 leading-relaxed line-clamp-4">{post.description}</p>
    </motion.a>
  );
}

/** Compact featured card: text only (the generated brand art was three identical question marks, which told the visitor nothing). */
export function PinnedCard({ post, i = 0 }: { post: PinnedPost; i?: number }) {
  return (
    <motion.a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.08 }}
      className="glass-card group flex flex-col border-white/10 p-5 transition-all hover:border-teal-500/40"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-widest text-teal-300">LinkedIn · {post.date}</span>
        <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-teal-300" aria-hidden="true" />
      </div>
      <h3 className="mb-2 text-base font-bold leading-snug text-white [text-wrap:balance] transition-colors group-hover:text-teal-300">{post.title}</h3>
      <p className="line-clamp-3 text-sm leading-relaxed text-zinc-300">{post.description}</p>
    </motion.a>
  );
}
