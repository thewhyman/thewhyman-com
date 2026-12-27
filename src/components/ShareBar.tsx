'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Check, Link2, Mail, Share2 } from 'lucide-react';
import ChannelIcon from './ChannelIcon';
import { buildShareLinks, canonicalUrl } from '@/lib/share';

/**
 * 1-click Share / Recommend bar. 100% client-side: no backend, no email service.
 * Always shares the page the visitor is on right now (canonical thewhyman.com origin), including after
 * client-side navigation: URL comes from usePathname for the rendered hrefs and is re-read from
 * window.location + document.title at click time, so a SPA route change can never leave a stale link.
 */
export default function ShareBar({
  heading = 'Share this page',
  note,
  className = '',
  tone = 'ink',
  compact = false,
}: { heading?: string; note?: string; className?: string; tone?: 'ink' | 'dark'; compact?: boolean }) {
  const pathname = usePathname();
  const [title, setTitle] = useState('The Why Man');
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);
  // Title follows route changes (Next updates document.title after the transition settles).
  useEffect(() => {
    setTitle(document.title || 'The Why Man');
    const t = setTimeout(() => setTitle(document.title || 'The Why Man'), 300);
    return () => clearTimeout(t);
  }, [pathname]);

  const live = useCallback(() => {
    const url = canonicalUrl(window.location.pathname);
    return { url, title: document.title || 'The Why Man' };
  }, []);

  const links = buildShareLinks(canonicalUrl(pathname || '/'), title);
  const refresh = (key: 'linkedin' | 'x' | 'whatsapp' | 'email') => (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { url, title: t } = live();
    e.currentTarget.href = buildShareLinks(url, t)[key];
  };

  async function copy() {
    const { url } = live();
    let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch { /* fall through to legacy path */ }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch { ok = false; }
    }
    if (ok) {
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    }
  }

  async function nativeShare() {
    const { url, title: t } = live();
    try { await navigator.share({ title: t, text: buildShareLinks(url, t).text, url }); } catch { /* user cancelled */ }
  }

  const btn = tone === 'ink'
    ? 'border-[#3AA7AB]/40 text-white hover:border-[#68CFD2] hover:text-[#68CFD2]'
    : 'border-white/15 text-zinc-300 hover:border-teal-400/60 hover:text-teal-300';
  const base = `inline-flex items-center gap-1.5 rounded-full border ${compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-2 text-xs'} font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68CFD2] ${btn}`;

  return (
    <div className={`${className} ${compact ? 'flex flex-wrap items-center gap-x-3 gap-y-2' : ''}`} data-testid="share-bar" role="group" aria-label="Share or recommend this page">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#68CFD2]">{heading}</p>
      {note && !compact && <p className="mt-1 text-xs text-[#9fc4c6]">{note}</p>}
      <div className={`${compact ? '' : 'mt-3 '}flex flex-wrap gap-1.5 sm:gap-2`}>
        <button type="button" onClick={copy} data-share="copy" className={base}>
          {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Link2 className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{copied ? 'Copied!' : 'Copy link'}</span>
        </button>
        <a href={links.linkedin} onClick={refresh('linkedin')} target="_blank" rel="noopener noreferrer" data-share="linkedin" className={base}>
          <ChannelIcon id="linkedin" className="h-3.5 w-3.5" /> LinkedIn
        </a>
        <a href={links.x} onClick={refresh('x')} target="_blank" rel="noopener noreferrer" data-share="x" className={base}>
          <ChannelIcon id="x" className="h-3.5 w-3.5" /> X
        </a>
        <a href={links.whatsapp} onClick={refresh('whatsapp')} target="_blank" rel="noopener noreferrer" data-share="whatsapp" className={base}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-4.9A8.5 8.5 0 1 1 8 19.4L3 21z" /><path d="M9 10c0 3 2.5 5 5 5l1.2-1.4-1.9-1-.8.6c-.8-.4-1.4-1-1.8-1.8l.6-.8-1-1.9L9 10z" /></svg> WhatsApp
        </a>
        <a href={links.email} onClick={refresh('email')} data-share="email" className={base}>
          <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Email a friend
        </a>
        {canNativeShare && (
          <button type="button" onClick={nativeShare} data-share="native" className={base}>
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" /> Share…
          </button>
        )}
      </div>
      <span role="status" aria-live="polite" className="sr-only">{copied ? 'Link copied to clipboard' : ''}</span>
    </div>
  );
}
