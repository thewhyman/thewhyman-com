'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, X } from 'lucide-react';
import SubstackSubscribe from './SubstackSubscribe';
import ShareBar from './ShareBar';
import { CHANNEL_BY_ID, FOLLOW_ALL_CHANNELS } from '@/data/channels';

/** One-shot "Follow everywhere" dialog. Opens: automatically on first visit to "/", and any time via the
 *  `open-follow` window event (header button). Skip / Escape / backdrop / close store dismissal in
 *  localStorage so repeat visitors are not blocked; the header button always reopens it. */
export const FOLLOW_DISMISSED_KEY = 'twm-follow-dismissed';

const PLATFORMS = FOLLOW_ALL_CHANNELS.map((c) => ({ id: c.id, sub: c.sub, label: c.label, cta: c.cta, href: c.followUrl }));

/** Open a URL in a new tab keeping noopener + noreferrer semantics AND a usable handle.
 *  window.open(url, '_blank', 'noopener,noreferrer') always returns null per the HTML spec, even when the tab
 *  opened, so it cannot distinguish "opened" from "blocked". Instead: open about:blank (handle is non-null only if
 *  the browser allowed the tab), sever the opener, then navigate via a no-referrer meta refresh. */
export function openIsolated(url: string): boolean {
  const win = window.open('about:blank', '_blank');
  if (!win) return false;
  try {
    win.opener = null;
    win.document.open();
    win.document.write(
      `<!doctype html><meta name="referrer" content="no-referrer"><meta http-equiv="refresh" content="0;url=${url.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"><title>Opening…</title>`,
    );
    win.document.close();
  } catch {
    win.location.replace(url); // cross-origin already / document locked: plain navigation, opener already severed
  }
  return true;
}

export default function FollowModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const doneRef = useRef<Record<string, boolean>>({});
  const [blocked, setBlocked] = useState(false);

  const markDone = useCallback((id: string) => {
    doneRef.current = { ...doneRef.current, [id]: true };
    setDone(doneRef.current);
  }, []);

  // Must open every tab synchronously inside the click handler (popup blockers key on the user gesture).
  const followAll = useCallback(() => {
    if (PLATFORMS.every((p) => doneRef.current[p.id])) return;
    let anyBlocked = false;
    for (const p of PLATFORMS) {
      if (doneRef.current[p.id]) continue;
      if (openIsolated(p.href)) markDone(p.id);
      else anyBlocked = true;
    }
    setBlocked(anyBlocked);
  }, [markDone]);

  const doneCount = PLATFORMS.filter((p) => done[p.id]).length;
  const allDone = doneCount === PLATFORMS.length;
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    try { localStorage.setItem(FOLLOW_DISMISSED_KEY, '1'); } catch { /* storage blocked: stay usable */ }
    setOpen(false);
  }, []);

  // first visit, landing page only
  useEffect(() => {
    if (pathname !== '/') return;
    let dismissed = false;
    try { dismissed = localStorage.getItem(FOLLOW_DISMISSED_KEY) === '1'; } catch { /* ignore */ }
    if (dismissed) return;
    const t = setTimeout(() => { returnFocus.current = document.activeElement as HTMLElement | null; setOpen(true); }, 1200);
    return () => clearTimeout(t);
  }, [pathname]);

  // header button / any caller
  useEffect(() => {
    const onOpen = () => { returnFocus.current = document.activeElement as HTMLElement | null; setOpen(true); };
    window.addEventListener('open-follow', onOpen);
    return () => window.removeEventListener('open-follow', onOpen);
  }, []);

  // focus handling, scroll lock, Escape, focus trap
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const el = dialogRef.current;
    const focusables = () => Array.from(el?.querySelectorAll<HTMLElement>('a[href],button,iframe,input,[tabindex]:not([tabindex="-1"])') ?? []).filter((n) => !n.hasAttribute('disabled'));
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      returnFocus.current?.focus?.();
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-end justify-center sm:items-center sm:p-6" data-testid="follow-modal">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={close} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="follow-title"
        aria-describedby="follow-desc"
        className="relative max-h-[94vh] w-full overflow-y-auto rounded-t-3xl border border-[#3AA7AB]/30 p-5 shadow-[0_30px_100px_-20px_rgba(58,167,171,0.45)] sm:max-w-lg sm:rounded-3xl sm:p-8"
        style={{ background: 'radial-gradient(120% 120% at 20% 0%, #12343a 0%, #0C262A 55%, #091d20 100%)' }}
      >
        <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 text-[#9fc4c6] hover:text-white">
          <X className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/twm-logo-centered.png" width={512} height={512} alt="The Why Man" className="h-full w-full object-contain" />
          </span>
          <div>
            <h2 id="follow-title" className="text-2xl font-extrabold leading-tight tracking-tight text-white">Follow <span className="text-[#68CFD2]">everywhere</span></h2>
            <p id="follow-desc" className="mt-1 text-sm text-[#9fc4c6]">thewhyman.com is home. Subscribe on whichever channel you use to get the latest updates.</p>
          </div>
        </div>

        <section className="mt-6" aria-label="Subscribe on Substack">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#68CFD2]">Newsletter · Substack</h3>
          <p className="mb-2 mt-0.5 text-xs font-normal text-[#9fc4c6]">{CHANNEL_BY_ID.substack.sub}</p>
          <SubstackSubscribe id="modal" sentExtra={<ShareBar heading="Know someone who'd like this?" note="Recommend this page to a friend in one click." />} />
        </section>

        <div className="mt-5">
          <button
            type="button"
            onClick={followAll}
            aria-disabled={allDone}
            data-testid="follow-all-4"
            className={`w-full rounded-full px-6 py-3.5 text-base font-extrabold transition-opacity ${allDone ? 'border border-[#68CFD2] bg-[#68CFD2]/15 text-[#68CFD2]' : 'bg-[#3AA7AB] text-[#0C262A] shadow-[0_10px_30px_-10px_rgba(104,207,210,0.7)] hover:bg-[#68CFD2]'}`}
          >
            {allDone ? 'All 4 channels opened ✓' : doneCount > 0 ? `Open remaining ${PLATFORMS.length - doneCount}` : 'Follow all 4'}
          </button>
          <p aria-live="polite" data-testid="follow-all-note" className="mt-2 min-h-[1.25rem] text-center text-xs text-[#9fc4c6]">
            {blocked && !allDone ? 'Your browser blocked extra tabs. Tap the remaining channels below.' : ''}
          </p>
        </div>

        <ul className="mt-2 grid gap-2">
          {PLATFORMS.map((p) => (
            <li key={p.id}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => markDone(p.id)}
                data-platform={p.id}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-3 text-sm font-bold sm:px-4 transition-colors ${done[p.id] ? 'border-[#68CFD2] bg-[#68CFD2]/15 text-[#68CFD2]' : 'border-[#3AA7AB]/30 text-white hover:border-[#68CFD2]/70'}`}
              >
                <span className="flex flex-col">
                  <span>{p.label}</span>
                  <span className="text-xs text-[#9fc4c6] font-normal">{p.sub}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs">
                  {done[p.id] ? <><Check className="h-4 w-4" aria-hidden="true" /> Opened</> : p.cta}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <Link
          href="/meet#community"
          data-testid="follow-community-card"
          onClick={() => {
            close();
            // Already on /meet: the route does not change, so scroll explicitly once the modal unlocks the body.
            if (pathname === '/meet') setTimeout(() => document.getElementById('community')?.scrollIntoView({ behavior: 'smooth' }), 50);
          }}
          className="mt-5 block rounded-xl border border-[#68CFD2]/40 bg-[#68CFD2]/10 px-4 py-3 transition-colors hover:border-[#68CFD2]"
        >
          <span className="block text-sm font-extrabold text-white">Unlock a free 30-min session <span aria-hidden="true">→</span></span>
          <span className="mt-0.5 block text-xs text-[#9fc4c6]">Career, College Major, Startup, or AI Tech advice.</span>
        </Link>

        <div className="mt-4 text-center">
          <button type="button" onClick={close} className="text-xs text-[#9fc4c6]/70 underline underline-offset-4 hover:text-white">
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
