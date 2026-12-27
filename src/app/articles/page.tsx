import React from 'react';
import { ExternalLink, Pin, PenLine } from 'lucide-react';
import ResourceSubNav from '@/components/hubs/ResourceSubNav';
import RelatedRail from '@/components/hubs/RelatedRail';
import FollowButton from '@/components/FollowButton';
import InlineSubscribe from '@/components/InlineSubscribe';
import { ArticleCard, PinnedCard } from '@/components/articles/ArticleCards';
import { ARTICLES, PINNED_POSTS } from '@/data/articles';
import { SUBSTACK_HOME } from '@/data/channels';

export default function ArticlesPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-5 pb-24 pt-32 text-zinc-100 sm:px-8">
      <div className="pointer-events-none absolute -left-1/4 top-0 h-[800px] w-[800px] rounded-full bg-teal-500/10 blur-[120px]" />
      <section className="relative z-10 mx-auto max-w-screen-xl">
        <div className="mb-6 w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">
          THE WHY MAN • WRITING &amp; TALKS
        </div>
        <h1 className="mb-6 text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">ARTICLES</h1>
        <p className="mb-10 max-w-2xl text-xl leading-relaxed text-zinc-400">
          My own writing and pinned posts, on agentic harnesses, evaluation architecture, applied AI and the future of work.
        </p>

        <ResourceSubNav current="articles" className="mb-14" />

        <div className="mb-8">
          <div className="mb-8 flex items-center gap-2">
            <Pin className="h-3 w-3 text-teal-400" />
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">Pinned posts</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PINNED_POSTS.map((post, i) => <PinnedCard key={post.url} post={post} i={i} />)}
          </div>
        </div>

        <InlineSubscribe />

        {ARTICLES.length > 0 && (
          <div id="articles" className="scroll-mt-28">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <PenLine className="h-3 w-3 text-teal-400" />
                <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">Latest writing</h2>
              </div>
              <a
                href={SUBSTACK_HOME}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-zinc-500 transition-colors hover:text-teal-400"
              >
                Newsletter archive <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {ARTICLES.map((post, i) => <ArticleCard key={post.url} post={post} i={i} />)}
            </div>
          </div>
        )}

        <RelatedRail current="articles" className="mt-20" />
        <FollowButton className="mt-12" />
      </section>
    </main>
  );
}
