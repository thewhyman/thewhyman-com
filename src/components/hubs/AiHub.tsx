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
  const cls = 'h-5 w-5 text-[#3AA7AB]';
  if (/book/.test(k)) return <BookOpen className={cls} aria-hidden="true" />;
  if (/course/.test(k)) return <GraduationCap className={cls} aria-hidden="true" />;
  if (/video|podcast|ted|playlist|movie|series|documentary|youtube/.test(k)) return <Play className={cls} aria-hidden="true" />;
  if (/community|person/.test(k)) return <Users className={cls} aria-hidden="true" />;
  if (/tool/.test(k)) return <Wrench className={cls} aria-hidden="true" />;
  return <FileText className={cls} aria-hidden="true" />;
}

/** Small leading visual: vendored image when present (book cover or thumbnail), otherwise the kind icon. Never a broken image. */
function RowMedia({ item, src }: { item: AiResource; src?: string }) {
  const [failed, setFailed] = useState(false);
  const isBook = /book/i.test(item.kind);
  const showImg = !!src && !failed;
  const box = isBook ? 'h-16 w-11' : 'h-12 w-20';
  return (
    <span aria-hidden="true" className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#071a1d] ring-1 ring-[#3AA7AB]/20 ${box}`}>
      {showImg ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} className={isBook ? 'h-full w-full object-cover' : 'h-full w-full object-cover'} />
          {isPlay(item) && !isBook && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/60 ring-1 ring-white/40"><Play className="ml-px h-3 w-3 fill-white text-white" /></span>
            </span>
          )}
        </>
      ) : (
        <span data-fallback="true" className="flex h-full w-full items-center justify-center" style={{ background: 'linear-gradient(135deg,#0f2f34,#071a1d)' }}><KindIcon kind={item.kind} /></span>
      )}
    </span>
  );
}

function Row({ item, hidden }: { item: AiResource; hidden?: boolean }) {
  const src = item.image ?? resourceImage(item.url);
  const media = <RowMedia item={item} src={src} />;
  const meta = [item.kind, item.by].filter(Boolean).join(' · ');
  return (
    <li hidden={hidden} className={`${hidden ? 'hidden' : 'flex'} group gap-3 rounded-xl border border-[#3AA7AB]/20 bg-[#0C262A]/70 p-3 transition-colors hover:border-[#68CFD2]/60`}>
      {item.url && !item.unavailable ? <a href={item.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="shrink-0">{media}</a> : media}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          {item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[15px] font-bold leading-snug text-white hover:text-[#68CFD2]">
              <span className="[text-wrap:balance]">{item.title}</span>
            </a>
          ) : (
            <span className="text-[15px] font-bold leading-snug text-white [text-wrap:balance]">{item.title}</span>
          )}
          {item.url ? <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#3AA7AB]/70 transition-colors group-hover:text-[#68CFD2]" aria-hidden="true" /> : null}
        </div>
        <p className="mt-0.5 text-xs font-medium text-[#9fc4c6]">{meta}</p>
        {item.unavailable && <p className="mt-1 text-xs font-bold uppercase tracking-wider text-amber-300">Link currently unavailable</p>}
        {item.note && <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-zinc-300">{item.note}</p>}
        {item.more && (
          <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {item.more.map((m) => (
              <a key={m.url} href={m.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#68CFD2] underline decoration-[#3AA7AB]/50 underline-offset-4 hover:text-white">
                {m.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

/** Items shown per category before "Show all". Everything stays in the DOM (hidden), so nothing curated is lost. */
const PREVIEW = 4;

export default function AiHub({ categories, midSlot }: { categories: AiCategory[]; midSlot?: React.ReactNode }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<string>('all');
  const [open, setOpen] = useState<Record<string, boolean>>({});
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
  // Filtering (search or a single category) is itself the way to narrow down, so show every match then.
  const expandAll = !!q || active !== 'all';
  const chips = [{ id: 'all', title: 'All' }, ...categories.map((c) => ({ id: c.id, title: c.title }))];

  return (
    <section aria-label="AI Guide">
      <div className="mb-6 sm:sticky sm:top-20 z-30 rounded-2xl border border-[#3AA7AB]/25 bg-[#071a1d]/95 p-3 backdrop-blur-xl">
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative block flex-1">
            <span className="sr-only">Search the AI Guide</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3AA7AB]" aria-hidden="true" />
            <input
              id="ai-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search books, courses, videos, people…"
              autoComplete="off"
              className="w-full rounded-xl border border-[#3AA7AB]/30 bg-[#0C262A] py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-zinc-400 focus:border-[#68CFD2] focus:outline-none"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          {/* Phones: one native picker instead of a row of pills that runs off the screen. */}
          <label className="sm:hidden">
            <span className="sr-only">Category</span>
            <select value={active} onChange={(e) => setActive(e.target.value)} className="w-full rounded-xl border border-[#3AA7AB]/30 bg-[#0C262A] px-3 py-2.5 text-sm text-white focus:border-[#68CFD2] focus:outline-none">
              {chips.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-2.5 hidden flex-wrap gap-1.5 sm:flex" role="group" aria-label="Categories">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              aria-pressed={active === c.id}
              className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                active === c.id ? 'border-[#68CFD2] bg-[#68CFD2] text-[#0C262A]' : 'border-[#3AA7AB]/30 text-[#9fc4c6] hover:border-[#68CFD2]/70 hover:text-white'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
        <p className="mt-2 px-1 text-xs text-zinc-300" aria-live="polite" id="ai-count">
          {total} {total === 1 ? 'item' : 'items'}
        </p>
      </div>

      {view.length === 0 && (
        <p className="rounded-2xl border border-dashed border-[#3AA7AB]/30 p-10 text-center text-zinc-300">
          Nothing matches “{query}”. Try a shorter search, or{' '}
          <button type="button" className="font-semibold text-[#68CFD2] underline" onClick={() => { setQuery(''); setActive('all'); }}>
            clear filters
          </button>
          .
        </p>
      )}

      <div className="space-y-8">
        {view.map((c, idx) => {
          const expanded = expandAll || !!open[c.id];
          const extra = c.shown.length - PREVIEW;
          return (
            <React.Fragment key={c.id}>
              <section id={c.id} className="scroll-mt-48">
                <h2 className="text-xl font-extrabold tracking-tight text-white">{c.title}</h2>
                {c.blurb && <p className="mt-0.5 max-w-3xl text-sm leading-relaxed text-[#9fc4c6]">{c.blurb}</p>}
                <ul id={`${c.id}-list`} className="mt-3 grid gap-3 md:grid-cols-2">
                  {c.shown.map((i, n) => (
                    <Row key={(i.url ?? '') + i.title} item={i} hidden={!expanded && n >= PREVIEW} />
                  ))}
                </ul>
                {!expandAll && extra > 0 && (
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`${c.id}-list`}
                    onClick={() => setOpen((o) => ({ ...o, [c.id]: !o[c.id] }))}
                    className="mt-3 rounded-full border border-[#3AA7AB]/40 px-4 py-1.5 text-xs font-bold text-[#68CFD2] transition-colors hover:border-[#68CFD2] hover:text-white"
                  >
                    {expanded ? 'Show fewer' : `Show all ${c.shown.length}`}
                  </button>
                )}
              </section>
              {/* Mid-page slot: after the first half of the categories, and only while enough of the list is showing. */}
              {midSlot && view.length >= 4 && idx === Math.floor(view.length / 2) - 1 && midSlot}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
