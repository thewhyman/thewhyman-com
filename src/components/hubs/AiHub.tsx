'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, FileText, GraduationCap, Play, Search, Users, Wrench, X } from 'lucide-react';
import { resourceImage } from '@/data/resourceImage';
import type { AiCategory, AiResource } from '@/data/aiResources';

function matches(item: AiResource, cat: AiCategory, q: string): boolean {
  if (!q) return true;
  const hay = [item.title, item.kind, item.by, item.note, item.unavailable ? 'unavailable' : '', cat.title, ...(item.more ?? []).map((m) => m.label)]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return q.split(/\s+/).every((t) => hay.includes(t));
}

const isYouTubeVideo = (u?: string) => !!u && /youtube\.com\/watch|youtu\.be\//.test(u);
const isPlay = (item: AiResource) => isYouTubeVideo(item.url) || /video|podcast|ted|playlist|movie|series|documentary/i.test(item.kind);

function KindIcon({ kind }: { kind: string }) {
  const k = kind.toLowerCase();
  const cls = 'h-8 w-8 text-[#3AA7AB]';
  if (/book/.test(k)) return <BookOpen className={cls} aria-hidden="true" />;
  if (/course/.test(k)) return <GraduationCap className={cls} aria-hidden="true" />;
  if (/video|podcast|ted|playlist|movie|series|documentary|youtube/.test(k)) return <Play className={cls} aria-hidden="true" />;
  if (/community|person/.test(k)) return <Users className={cls} aria-hidden="true" />;
  if (/tool/.test(k)) return <Wrench className={cls} aria-hidden="true" />;
  return <FileText className={cls} aria-hidden="true" />;
}

/** Card media: vendored image when present, otherwise a clean typographic tile (never a broken image). */
function CardMedia({ item, src }: { item: AiResource; src?: string }) {
  const [failed, setFailed] = useState(false);
  const isBook = /book/i.test(item.kind);
  const box = isBook ? 'h-60' : 'aspect-video';
  const play = isPlay(item);
  const showImg = !!src && !failed;
  const inner = showImg ? (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={isBook ? `Cover of ${item.title}` : ''}
        aria-hidden={isBook ? undefined : true}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={isBook ? 'h-full w-auto max-w-full rounded-sm object-contain shadow-[0_8px_24px_-6px_rgba(0,0,0,0.7)]' : 'h-full w-full object-cover'}
      />
      {play && !isBook && (
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 ring-1 ring-white/40"><Play className="ml-0.5 h-5 w-5 fill-white text-white" /></span>
        </span>
      )}
    </>
  ) : (
    <div data-fallback="true" className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
      <KindIcon kind={item.kind} />
      {isBook ? <span className="line-clamp-3 text-sm font-extrabold leading-snug text-white [text-wrap:balance]">{item.title}</span> : <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#3AA7AB]">{item.kind}</span>}
      {isBook && item.by && <span className="line-clamp-1 text-[11px] text-[#9fc4c6]">{item.by}</span>}
    </div>
  );
  return (
    <div className={`relative mb-4 flex w-full items-center justify-center overflow-hidden rounded-xl bg-[#071a1d] ${isBook && showImg ? 'py-3' : ''} ${box}`} style={showImg ? undefined : { background: 'linear-gradient(135deg,#0f2f34,#071a1d)' }}>
      {inner}
    </div>
  );
}

function Card({ item }: { item: AiResource }) {
  const src = item.image ?? resourceImage(item.url);
  const media = <CardMedia item={item} src={src} />;
  return (
    <li className="group flex flex-col rounded-2xl border border-[#3AA7AB]/20 bg-[#0C262A]/70 p-5 transition-colors hover:border-[#68CFD2]/60">
      {item.url && !item.unavailable ? <a href={item.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">{media}</a> : media}
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#3AA7AB]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#68CFD2]">{item.kind}</span>
        {item.url ? <ArrowUpRight className="h-4 w-4 text-[#3AA7AB]/60 transition-colors group-hover:text-[#68CFD2]" aria-hidden="true" /> : null}
      </div>
      {item.url ? (
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-base font-bold leading-snug text-white hover:text-[#68CFD2]">
          <span className="[text-wrap:balance]">{item.title}</span>
        </a>
      ) : (
        <span className="text-base font-bold leading-snug text-white [text-wrap:balance]">{item.title}</span>
      )}
      {item.unavailable && <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-amber-400/90">Link currently unavailable</p>}
      {item.by && <p className="mt-1 text-xs font-medium text-[#9fc4c6]">{item.by}</p>}
      {item.note && <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.note}</p>}
      {item.more && (
        <div className="mt-3 flex flex-wrap gap-3 text-xs">
          {item.more.map((m) => (
            <a key={m.url} href={m.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#68CFD2] underline decoration-[#3AA7AB]/50 underline-offset-4 hover:text-white">
              {m.label} ↗
            </a>
          ))}
        </div>
      )}
    </li>
  );
}

export default function AiHub({ categories, midSlot }: { categories: AiCategory[]; midSlot?: React.ReactNode }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<string>('all');
  const q = query.trim().toLowerCase();

  const view = useMemo(
    () =>
      categories
        .filter((c) => active === 'all' || c.id === active)
        .map((c) => ({ ...c, shown: c.items.filter((i) => matches(i, c, q)) }))
        .filter((c) => c.shown.length > 0),
    [categories, active, q],
  );
  const total = view.reduce((n, c) => n + c.shown.length, 0);

  return (
    <section aria-label="AI resources">
      <div className="sticky top-24 z-30 -mx-2 mb-8 rounded-2xl border border-[#3AA7AB]/25 bg-[#071a1d]/90 p-3 backdrop-blur-xl sm:p-4">
        <label className="relative block">
          <span className="sr-only">Search AI resources</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3AA7AB]" aria-hidden="true" />
          <input
            id="ai-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search books, courses, videos, people…"
            autoComplete="off"
            className="w-full rounded-xl border border-[#3AA7AB]/30 bg-[#0C262A] py-3 pl-11 pr-11 text-sm text-white placeholder:text-zinc-500 focus:border-[#68CFD2] focus:outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Categories">
          {[{ id: 'all', title: 'All' }, ...categories.map((c) => ({ id: c.id, title: c.title }))].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              aria-pressed={active === c.id}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                active === c.id ? 'border-[#68CFD2] bg-[#68CFD2] text-[#0C262A]' : 'border-[#3AA7AB]/30 text-[#9fc4c6] hover:border-[#68CFD2]/70 hover:text-white'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
        <p className="mt-2 px-1 text-xs text-zinc-500" aria-live="polite" id="ai-count">
          {total} {total === 1 ? 'resource' : 'resources'}
        </p>
      </div>

      {view.length === 0 && (
        <p className="rounded-2xl border border-dashed border-[#3AA7AB]/30 p-10 text-center text-zinc-400">
          Nothing matches “{query}”. Try a shorter search, or{' '}
          <button type="button" className="font-semibold text-[#68CFD2] underline" onClick={() => { setQuery(''); setActive('all'); }}>
            clear filters
          </button>
          .
        </p>
      )}

      <div className="space-y-12">
        {view.map((c, idx) => (
          <React.Fragment key={c.id}>
            <section id={c.id} className="scroll-mt-56">
              <h2 className="text-2xl font-extrabold tracking-tight text-white">{c.title}</h2>
              {c.blurb && <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[#9fc4c6]">{c.blurb}</p>}
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {c.shown.map((i) => (
                  <Card key={(i.url ?? '') + i.title} item={i} />
                ))}
              </ul>
            </section>
            {/* Mid-page slot: after the first half of the categories, and only while enough of the list is showing. */}
            {midSlot && view.length >= 4 && idx === Math.floor(view.length / 2) - 1 && midSlot}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
