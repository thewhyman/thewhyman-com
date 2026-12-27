'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Share2, UserPlus } from 'lucide-react';
import ChannelIcon from './ChannelIcon';
import ShareBar from './ShareBar';
import { CHANNELS } from '@/data/channels';

/** Show once the visitor has scrolled past the header / hero. */
const SHOW_AFTER_PX = 280;
/** Tailwind `xl` breakpoint: wide screens get the vertical rail, everything narrower gets the compact pill. */
const WIDE_QUERY = '(min-width: 1280px)';
/** Any open dialog (Follow modal, Ask Me Anything, future ones) hides the widget. Our own popover is not role=dialog. */
const DIALOG_SELECTOR = '[role="dialog"], [data-testid="follow-modal"]';

/**
 * Floating Follow · Share widget, mounted once by the root layout.
 *  - xl+: slim vertical rail on the left margin (5 channel icons, Follow, Share).
 *  - below xl: compact bottom-left Follow · Share pill (no icon strip).
 * Hidden at the top of the page, at the site footer, and whenever any dialog is open, so it never competes with
 * the footer, the Follow modal, or the Ask Me Anything widget (bottom-right). Channel links come from CHANNELS.
 */
export default function FloatingFollowRail() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [wide, setWide] = useState<boolean | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const shareBtnRef = useRef<HTMLButtonElement>(null);

  const visible = scrolled && !footerInView && !dialogOpen && wide !== null;

  // Scroll depth.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SHOW_AFTER_PX);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  // Breakpoint.
  useEffect(() => {
    const mq = window.matchMedia(WIDE_QUERY);
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Site footer in viewport (re-attached after client-side navigation in case the node was replaced).
  useEffect(() => {
    const footer = document.querySelector('[data-testid="site-footer"]');
    if (!footer || typeof IntersectionObserver === 'undefined') { setFooterInView(false); return; }
    const io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  // Any open dialog (mounted on open, unmounted on close).
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const open = Array.from(document.querySelectorAll(DIALOG_SELECTOR)).some((el) => !rootRef.current?.contains(el));
      setDialogOpen(open);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['role', 'data-testid'] });
    return () => { mo.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, []);

  // Popover housekeeping: close when the widget hides or the page changes.
  useEffect(() => { if (!visible) setShareOpen(false); }, [visible]);
  useEffect(() => { setShareOpen(false); }, [pathname]);

  // Escape + outside click close the share popover.
  useEffect(() => {
    if (!shareOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setShareOpen(false); shareBtnRef.current?.focus(); }
    };
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setShareOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [shareOpen]);

  const openFollow = useCallback(() => {
    setShareOpen(false);
    window.dispatchEvent(new CustomEvent('open-follow'));
  }, []);

  if (!visible) return null;

  const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68CFD2]';
  const shareButton = (cls: string, children: React.ReactNode) => (
    <button
      ref={shareBtnRef}
      type="button"
      onClick={() => setShareOpen((o) => !o)}
      aria-label="Share this page"
      title="Share this page"
      aria-expanded={shareOpen}
      aria-controls="floating-share-popover"
      data-testid="floating-share"
      className={`${cls} ${focusRing}`}
    >
      {children}
    </button>
  );
  const popover = (position: string) =>
    shareOpen && (
      <div
        id="floating-share-popover"
        data-testid="floating-share-popover"
        className={`${position} rounded-2xl border border-[#3AA7AB]/30 bg-[#071a1d]/95 p-4 shadow-2xl shadow-black/60 backdrop-blur`}
      >
        <ShareBar heading="Share this page" tone="dark" />
      </div>
    );

  if (wide) {
    return (
      <div
        ref={rootRef}
        data-testid="floating-follow-rail"
        role="group"
        aria-label="Follow and share"
        className="fixed left-4 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-1.5 rounded-full border border-[#3AA7AB]/30 bg-[#071a1d]/90 p-1.5 shadow-xl shadow-black/50 backdrop-blur"
      >
        {CHANNELS.map((c) => (
          <a
            key={c.id}
            href={c.followUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${c.label}: ${c.sub}`}
            data-channel={c.id}
            className={`group relative flex h-9 w-9 items-center justify-center rounded-full text-[#9fc4c6] transition-colors hover:bg-[#0C262A] hover:text-[#68CFD2] ${focusRing}`}
          >
            <ChannelIcon id={c.id} className="h-4 w-4" />
            <span
              role="tooltip"
              className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-md border border-[#3AA7AB]/30 bg-[#071a1d] px-2 py-1 text-xs font-semibold text-white group-hover:block group-focus-visible:block"
            >
              {c.label}
            </span>
          </a>
        ))}
        <span className="my-0.5 h-px w-5 bg-[#3AA7AB]/30" aria-hidden="true" />
        <button
          type="button"
          onClick={openFollow}
          aria-label="Follow everywhere"
          title="Follow everywhere"
          data-testid="floating-follow"
          className={`flex h-9 w-9 items-center justify-center rounded-full bg-[#68CFD2] text-[#0C262A] transition-opacity hover:opacity-90 ${focusRing}`}
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="relative">
          {shareButton(
            'flex h-9 w-9 items-center justify-center rounded-full border border-[#3AA7AB]/40 text-white transition-colors hover:border-[#68CFD2] hover:text-[#68CFD2]',
            <Share2 className="h-4 w-4" aria-hidden="true" />,
          )}
          {popover('absolute left-full bottom-0 ml-3 w-72')}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      data-testid="floating-follow-rail"
      role="group"
      aria-label="Follow and share"
      className="fixed bottom-4 left-3 z-40"
    >
      {/* Below sm the Ask Me Anything invite bubble (bottom-24, up to 264px wide) spans most of the width, so the
          popover is lifted clear above it instead of sitting on the pill; from sm up it attaches to the pill. */}
      {popover('fixed bottom-[16.5rem] left-3 w-[min(16.5rem,calc(100vw-1.5rem))] sm:absolute sm:bottom-full sm:left-0 sm:mb-2')}
      <div className="flex items-center overflow-hidden rounded-full border border-[#3AA7AB]/40 bg-[#071a1d]/95 text-xs font-extrabold shadow-xl shadow-black/50 backdrop-blur">
        <button
          type="button"
          onClick={openFollow}
          data-testid="floating-follow"
          className={`px-3.5 py-2.5 text-[#68CFD2] transition-colors hover:text-white ${focusRing}`}
        >
          Follow
        </button>
        <span className="text-[#3AA7AB]/70" aria-hidden="true">·</span>
        {shareButton('px-3.5 py-2.5 text-white transition-colors hover:text-[#68CFD2]', 'Share')}
      </div>
    </div>
  );
}
