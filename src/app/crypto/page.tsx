import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import InkHero from '@/components/hubs/InkHero';
import FollowButton from '@/components/FollowButton';
import { CRYPTO_INTRO, CRYPTO_STEPS, CRYPTO_SUBSCRIBE, YT_CHANNEL } from '@/data/cryptoPath';
import { SITE_URL } from '@/lib/structuredData';

const TITLE = 'Crypto Reading Order | The Why Man';
const DESC = 'Crypto Reading Order — start with WHY, then HOW, then WHAT. A 12-post guided path from The Why Man.';
const OG = `${SITE_URL}/crypto/og.png`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE_URL}/crypto` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE_URL}/crypto`, siteName: 'The Why Man', type: 'website', images: [{ url: OG, width: 1200, height: 630, alt: 'Crypto Reading Order — The Why Man' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [OG] },
};

export default function CryptoPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8">
      <InkHero lineOne="Crypto Reading Order" lineTwo="Start with WHY, then HOW, then WHAT" sub="The Why Man · thewhyman.com/crypto" />

      <p className="mt-10 text-lg font-semibold text-white">{CRYPTO_INTRO.order}</p>
      <p className="mt-1 text-zinc-400">{CRYPTO_INTRO.numbered}</p>

      <ol className="relative mt-10 space-y-0" aria-label="Crypto reading path">
        {CRYPTO_STEPS.map((s, idx) => (
          <li key={s.key} className="relative flex gap-4 pb-10 sm:gap-6" id={s.key.toLowerCase()}>
            {idx < CRYPTO_STEPS.length - 1 && <span aria-hidden="true" className="absolute left-[1.45rem] top-14 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-[#3AA7AB] to-[#3AA7AB]/10 sm:left-[1.7rem]" />}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#68CFD2] bg-[#0C262A] text-lg font-extrabold text-[#68CFD2] sm:h-14 sm:w-14">{s.step}</div>
            <div className="min-w-0 flex-1 rounded-2xl border border-[#3AA7AB]/25 bg-[#0C262A]/70 p-5 sm:p-6">
              <h2 className="text-2xl font-extrabold tracking-tight text-white">{s.heading}</h2>
              {s.copy && <p className="mt-2 text-sm leading-relaxed text-[#9fc4c6]">{s.copy}</p>}
              <ul className="mt-4 space-y-2">
                {s.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-3 rounded-xl border border-[#3AA7AB]/20 bg-black/20 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-[#68CFD2]/70 hover:text-[#68CFD2]">
                      <span>{l.title}</span>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#3AA7AB]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              {s.playlist && (
                <p className="mt-4 text-xs text-[#9fc4c6]">
                  <span className="font-bold uppercase tracking-widest text-[#68CFD2]">YouTube playlist</span>{' '}
                  <a href={s.playlist.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline decoration-[#3AA7AB]/60 underline-offset-4 hover:text-[#68CFD2]">{s.playlist.title} ↗</a>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <p className="text-center text-2xl font-extrabold text-white">{CRYPTO_INTRO.closing}</p>
      <div className="mt-6 flex justify-center">
        <a href={CRYPTO_SUBSCRIBE.url} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#68CFD2] px-7 py-3 text-sm font-extrabold text-[#0C262A] transition-opacity hover:opacity-90">
          {CRYPTO_SUBSCRIBE.label}
        </a>
      </div>
      <p className="mt-8 text-center text-sm text-[#9fc4c6]">
        All the Why / What / How playlists live on{' '}
        <a href={YT_CHANNEL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#68CFD2] underline underline-offset-4 hover:text-white">The Why Man on YouTube (@thewhyman007) ↗</a>
      </p>
      <FollowButton className="mt-12" />
    </main>
  );
}
