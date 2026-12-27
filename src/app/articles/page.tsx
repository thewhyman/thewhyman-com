import React from 'react';
import { ExternalLink, Pin, PenLine } from 'lucide-react';
import ResourceSubNav from '@/components/hubs/ResourceSubNav';
import RelatedRail from '@/components/hubs/RelatedRail';
import PageHeader from '@/components/PageHeader';
import InlineSubscribe from '@/components/InlineSubscribe';
import { ArticleCard, PinnedCard } from '@/components/articles/ArticleCards';
import { ARTICLES, PINNED_POSTS } from '@/data/articles';
import { SUBSTACK_HOME } from '@/data/channels';

export default function ArticlesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8">
      <PageHeader
        eyebrow="The Why Man · Writing & Talks"
        title="Articles"
        sub="My own writing and featured posts on agentic harnesses, evaluation architecture, applied AI and the future of work."
      />
      <ResourceSubNav current="articles" className="mb-10" />

      <section aria-labelledby="featured-heading" className="mb-12">
        <h2 id="featured-heading" className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-teal-300">
          <Pin className="h-3.5 w-3.5" aria-hidden="true" /> Featured on LinkedIn
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PINNED_POSTS.map((post, i) => <PinnedCard key={post.url} post={post} i={i} />)}
        </div>
      </section>

        {ARTICLES.length > 0 && (
          <div id="articles" className="scroll-mt-28">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <PenLine className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                <h2 className="text-xs font-black uppercase tracking-[0.22em] text-teal-300">Latest writing</h2>
              </div>
              <a
                href={SUBSTACK_HOME}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-zinc-400 transition-colors hover:text-teal-300"
              >
                Newsletter archive <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {ARTICLES.map((post, i) => <ArticleCard key={post.url} post={post} i={i} />)}
            </div>
          </div>
        )}

        <InlineSubscribe className="mb-0 mt-10" />

        <RelatedRail current="articles" className="mt-14" />
    </main>
  );
}
