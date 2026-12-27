import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import FollowButton from '@/components/FollowButton';

const REPO = 'https://github.com/Exponential-OS/prompt-engineering-in-action';

/** Open Source lives under Products (not Resources, not Writing & Talks). */
export default function OpenSourcePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-5 pb-24 pt-32 text-zinc-100 sm:px-8">
      <div className="pointer-events-none absolute -left-1/4 top-0 h-[800px] w-[800px] rounded-full bg-teal-500/10 blur-[120px]" />
      <section className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-6 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">
          THE WHY MAN • PRODUCTS
          <span className="rounded-full border border-amber-400/60 bg-amber-400/15 px-2 py-0.5 text-[9px] leading-none tracking-[0.15em] text-amber-300">OPEN SOURCE</span>
        </div>
        <h1 className="mb-6 text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">OPEN SOURCE</h1>
        <p className="mb-12 max-w-2xl text-xl leading-relaxed text-zinc-400">
          Free tools, built in the open. Co-Dialectic is the first.
        </p>

        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card group flex flex-col gap-6 border-white/5 p-8 transition-all hover:border-teal-500/30 md:flex-row md:items-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/codi/co-dialectic-preview.png" alt="Co-Dialectic preview" decoding="async" className="w-full shrink-0 rounded-xl border border-white/10 object-cover md:w-72" />
          <div className="flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-black text-white transition-colors group-hover:text-teal-300">Co-Dialectic</h2>
              <span className="rounded border border-teal-500/20 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-teal-400/70">AGPL-3.0</span>
              <span className="rounded-full border border-amber-400/60 bg-amber-400/15 px-2 py-0.5 text-[10px] font-black uppercase leading-none tracking-[0.15em] text-amber-300">Open Source</span>
            </div>
            <p className="mb-3 leading-relaxed text-zinc-400">
              A free, open-source prompt and context optimizer. It sharpens your prompt before the model
              answers, saves tokens, and recovers from chat crashes. Works with Claude, ChatGPT and Gemini.
            </p>
            <p className="text-sm leading-relaxed text-zinc-500">
              Socratic prompting asks questions in one direction, teacher to student. Plato&apos;s dialectic
              had both sides refine each other. Co-Dialectic applies that to AI: your prompts get sharper,
              its answers get sharper, both improve in the same loop.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-[11px] font-black uppercase tracking-widest text-teal-400">
            View on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </a>

        <section className="mt-12" aria-labelledby="upstream-heading">
          <h2 id="upstream-heading" className="mb-4 text-[11px] font-black uppercase tracking-[0.3em] text-teal-400">Upstream Contributions</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2" data-testid="upstream-contributions">
            <li className="glass-card border-white/5 p-6">
              <h3 className="mb-2 text-lg font-black text-white">Java / JAXB Specification</h3>
              <p className="leading-relaxed text-zinc-400">
                Named Java contributor (~2007 to 2009), resolving a platform-level defect in the JAXB toolchain.
              </p>
            </li>
            <li className="glass-card border-white/5 p-6">
              <h3 className="mb-2 text-lg font-black text-white">Spring Integration</h3>
              <p className="leading-relaxed text-zinc-400">
                Fixed bugs in Spring Integration, working directly with the specification lead.
              </p>
            </li>
          </ul>
        </section>

        <FollowButton className="mt-16" />
      </section>
    </main>
  );
}
