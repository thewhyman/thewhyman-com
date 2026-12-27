import React from 'react';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import InkHero from '@/components/hubs/InkHero';
import FollowButton from '@/components/FollowButton';
import { CRYPTO_INTRO, CRYPTO_STEPS, CRYPTO_SUBSCRIBE, YT_CHANNEL } from '@/data/cryptoPath';
import FollowTrigger from '@/components/FollowTrigger';
import { pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { pageSchema } from '@/lib/structuredData';
import ResourceSubNav from '@/components/hubs/ResourceSubNav';
import RelatedRail from '@/components/hubs/RelatedRail';
import InlineSubscribe from '@/components/InlineSubscribe';
import { resourceImage } from '@/data/resourceImage';

const TITLE = 'Crypto Reading Order | The Why Man';
const DESC = 'Crypto Reading Order — start with WHY, then HOW, then WHAT. An 11-post guided path from The Why Man.';

const PAGE = { title: TITLE, description: DESC, path: '/crypto' };
export const metadata: Metadata = pageMetadata({ ...PAGE, image: '/crypto/og.png', imageAlt: 'Crypto Reading Order — The Why Man' });

// The reading path is split after step 2 (WHY, HOW | WHAT, YouTube, AMA) so substantial content sits on both sides of the subscribe card.
const SPLIT_AT = 2;

export default function CryptoPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8">
      <JsonLd data={pageSchema({ ...PAGE, type: 'CollectionPage' })} />
      <InkHero lineOne="Crypto Reading Order" lineTwo="Start with WHY, then HOW, then WHAT" sub="The Why Man · thewhyman.com/crypto" />

      <ResourceSubNav current="crypto" className="mt-6" />

      <p className="mt-10 text-lg font-semibold text-white">{CRYPTO_INTRO.order}</p>
      <p className="mt-1 text-zinc-400">{CRYPTO_INTRO.numbered}</p>

      {/* The reading path is rendered as two lists around one subscribe card. */}
      {[CRYPTO_STEPS.slice(0, SPLIT_AT), CRYPTO_STEPS.slice(SPLIT_AT)].map((steps, part) => (
      <React.Fragment key={part}>
      {part === 1 && <InlineSubscribe />}
      <ol className={`relative space-y-0 ${part === 0 ? 'mt-10' : ''}`} start={part === 0 ? 1 : SPLIT_AT + 1} aria-label={part === 0 ? 'Crypto reading path' : 'Crypto reading path, continued'}>
        {steps.map((s, i) => { const idx = part === 0 ? i : SPLIT_AT + i; return (
          <li key={s.key} className="relative flex gap-4 pb-10 sm:gap-6" id={s.key.toLowerCase()}>
            {idx < CRYPTO_STEPS.length - 1 && <span aria-hidden="true" className="absolute left-[1.45rem] top-14 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-[#3AA7AB] to-[#3AA7AB]/10 sm:left-[1.7rem]" />}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#68CFD2] bg-[#0C262A] text-lg font-extrabold text-[#68CFD2] sm:h-14 sm:w-14">{s.step}</div>
            <div className="min-w-0 flex-1 rounded-2xl border border-[#3AA7AB]/25 bg-[#0C262A]/70 p-5 sm:p-6">
              <h2 className="text-2xl font-extrabold tracking-tight text-white">{s.heading}</h2>
              {s.copy && <p className="mt-2 text-sm leading-relaxed text-[#9fc4c6]">{s.copy}</p>}
              <ul className="mt-4 space-y-2">
                {s.links.map((l) => {
                  const thumb = resourceImage(l.url);
                  return (
                    <li key={l.url}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 rounded-xl border border-[#3AA7AB]/20 bg-black/20 p-2.5 pr-4 text-sm font-semibold text-white transition-colors hover:border-[#68CFD2]/70 hover:text-[#68CFD2]">
                        <span className="flex min-w-0 items-center gap-3">
                          {thumb ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={thumb} alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-14 w-24 shrink-0 rounded-lg bg-[#071a1d] object-cover" />
                          ) : (
                            <span aria-hidden="true" className="flex h-14 w-24 shrink-0 items-center justify-center rounded-lg text-lg font-extrabold text-[#3AA7AB]" style={{ background: 'linear-gradient(135deg,#0f2f34,#071a1d)' }}>{s.key === 'AMA' ? 'AMA' : s.key[0] + '?'}</span>
                          )}
                          <span>{l.title}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#3AA7AB]" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
              {s.playlist && (
                <a href={s.playlist.url} target="_blank" rel="noopener noreferrer" className="group mt-4 flex items-center gap-3 rounded-xl border border-[#3AA7AB]/20 bg-black/20 p-2.5 pr-4 transition-colors hover:border-[#68CFD2]/70">
                  {s.playlist.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={s.playlist.image} alt="" aria-hidden="true" loading="lazy" decoding="async" width={640} height={360} className="h-14 w-24 shrink-0 rounded-lg object-cover" />
                  )}
                  <span className="text-xs text-[#9fc4c6]">
                    <span className="block font-bold uppercase tracking-widest text-[#68CFD2]">YouTube playlist</span>
                    <span className="font-semibold text-white underline decoration-[#3AA7AB]/60 underline-offset-4 group-hover:text-[#68CFD2]">{s.playlist.title} ↗</span>
                  </span>
                </a>
              )}
            </div>
          </li>
        ); })}
      </ol>
      </React.Fragment>
      ))}

      <p className="text-center text-2xl font-extrabold text-white">{CRYPTO_INTRO.closing}</p>
      <div className="mt-6 flex justify-center">
        <FollowTrigger className="rounded-full bg-[#68CFD2] px-7 py-3 text-sm font-extrabold text-[#0C262A] transition-opacity hover:opacity-90">
          {CRYPTO_SUBSCRIBE.label}
        </FollowTrigger>
      </div>
      <p className="mt-8 text-center text-sm text-[#9fc4c6]">
        All the Why / What / How playlists live on{' '}
        <a href={YT_CHANNEL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#68CFD2] underline underline-offset-4 hover:text-white">The Why Man on YouTube (@thewhyman007) ↗</a>
      </p>
      <RelatedRail current="crypto" className="mt-16" />
      <FollowButton className="mt-12" />
    </main>
  );
}
