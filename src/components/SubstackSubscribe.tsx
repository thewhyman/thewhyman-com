'use client';

import React, { useRef, useState } from 'react';
import { SUBSTACK_HOME, SUBSTACK_SUBSCRIBE_POST } from '@/data/channels';

/**
 * Native Substack subscribe for thewhyman.blog, styled in the site's Ink theme.
 *
 * Why not Substack's /embed iframe: it lays itself out about 1.7x wider than the frame it sits in, so the logo, title,
 * email input and Subscribe button are clipped off the right edge at every width (reproduced 2026-12-26).
 *
 * This posts the same form the embed itself posts (action /api/v1/free?nojs=true, source=embed, field `email`; verified
 * from the live embed markup) into a hidden iframe, so the visitor never leaves the page or the modal.
 */
export default function SubstackSubscribe({ id = 'substack', sentExtra }: { id?: string; sentExtra?: React.ReactNode }) {
  const [state, setState] = useState<'idle' | 'sent'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const frame = `substack-target-${id}`;

  return (
    <div className="mx-auto w-full max-w-[480px] text-center">
      <iframe name={frame} title="Substack subscription response" aria-hidden="true" tabIndex={-1} className="hidden" />
      {state === 'sent' ? (
        <div role="status" className="rounded-2xl border border-[#68CFD2]/60 bg-[#68CFD2]/10 px-5 py-6">
          <p className="text-lg font-extrabold text-[#68CFD2]">Check your inbox</p>
          <p className="mt-1 text-sm text-[#cfe6e7]">Substack is sending you a confirmation email. Click the link in it to finish subscribing.</p>
          <a href={SUBSTACK_HOME} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-[#9fc4c6] underline underline-offset-4 hover:text-white">
            Nothing arrived? Subscribe on Substack ↗
          </a>
          {sentExtra && <div className="mt-4 border-t border-[#68CFD2]/30 pt-4 text-left">{sentExtra}</div>}
        </div>
      ) : (
        <form
          ref={formRef}
          method="post"
          action={SUBSTACK_SUBSCRIBE_POST}
          target={frame}
          onSubmit={(e) => {
            const f = e.currentTarget;
            (f.elements.namedItem('current_url') as HTMLInputElement).value = window.location.href;
            setTimeout(() => setState('sent'), 400);
          }}
          className="flex flex-col gap-2 sm:flex-row"
        >
          <input type="hidden" name="source" value="embed" />
          <input type="hidden" name="current_url" defaultValue="" />
          <label className="sr-only" htmlFor={`${id}-email`}>Email address</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Type your email…"
            className="min-w-0 flex-1 rounded-xl border border-[#3AA7AB]/40 bg-[#071a1d] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#68CFD2] focus:outline-none"
          />
          <button type="submit" className="rounded-xl bg-[#68CFD2] px-6 py-3 text-sm font-extrabold text-[#0C262A] hover:opacity-90">
            Subscribe
          </button>
        </form>
      )}
      <p className="mt-3 text-[11px] leading-snug text-[#9fc4c6]/70">
        Delivered by Substack. By subscribing you agree to Substack&apos;s Terms of Use, Privacy Policy and Information collection notice.
      </p>
    </div>
  );
}
