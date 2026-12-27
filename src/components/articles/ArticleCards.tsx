'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, ArrowUpRight, PenLine } from 'lucide-react';
import type { Article, PinnedPost } from '@/data/articles';

function getInitials(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'W';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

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
      className="glass-card p-6 group hover:border-teal-500/30 transition-all border-white/5 flex flex-col"
    >
      <ArticleImage src={post.image} />
      <div className="flex items-center justify-between mb-3">
        <div className="text-[10px] font-black text-teal-400 tracking-widest uppercase">{post.date}</div>
        <ArrowUpRight className="w-4 h-4 text-zinc-700 group-hover:text-teal-400 transition-colors" />
      </div>
      <h3 className="text-base font-bold text-white leading-snug mb-2 group-hover:text-teal-300 transition-colors">{post.title}</h3>
      <p className="text-[13px] text-zinc-400 leading-relaxed line-clamp-4">{post.description}</p>
    </motion.a>
  );
}

export function PinnedCard({ post, i = 0 }: { post: PinnedPost; i?: number }) {
  const [imageError, setImageError] = useState(false);
  const showFallback = !post.image || imageError;

  return (
    <motion.a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.12 }}
      className="glass-card p-0 group hover:border-teal-500/30 transition-all border-white/5 flex flex-col overflow-hidden"
    >
      <div className="w-full aspect-video bg-zinc-900 border-b border-white/5 relative flex items-center justify-center overflow-hidden shrink-0">
        {showFallback ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
              <Zap className="w-6 h-6 text-teal-400/60" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-teal-300/40 uppercase">{getInitials(post.title)}</span>
          </div>
        ) : (
          <>
            <div className="absolute inset-0 scale-110">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.image} alt="" aria-hidden="true" className="w-full h-full object-cover blur-xl opacity-30" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-contain relative z-10 transition-transform group-hover:scale-105 duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-50 z-20 pointer-events-none" />
          </>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="text-[10px] font-black text-teal-400 tracking-widest uppercase">{post.date}</div>
            <ArrowUpRight className="w-4 h-4 text-zinc-700 group-hover:text-teal-400 transition-colors" />
          </div>
          <h3 className="text-base font-bold text-white leading-snug mb-2 group-hover:text-teal-300 transition-colors">{post.title}</h3>
          <p className="text-[13px] text-zinc-400 leading-relaxed line-clamp-3">{post.description}</p>
        </div>
      </div>
    </motion.a>
  );
}
