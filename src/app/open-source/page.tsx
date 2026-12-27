import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

const REPO = 'https://github.com/Exponential-OS/prompt-engineering-in-action';

/** Open Source lives under Products (not Resources, not Writing & Talks). */
export default function OpenSourcePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8">
      <PageHeader
        eyebrow="The Why Man · Products"
        title="Open Source"
        sub="Free tools, built in the open. Co-Dialectic is the first."
      />

        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card group flex flex-col gap-6 border-white/10 p-5 sm:p-6 transition-all hover:border-teal-500/30 md:flex-row md:items-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/codi/co-dialectic-preview.png" alt="Co-Dialectic preview" decoding="async" className="w-full shrink-0 rounded-xl border border-white/10 object-cover md:w-72" />
          <div className="flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-black text-white transition-colors group-hover:text-teal-300">Co-Dialectic</h2>
              <span className="rounded-full border border-teal-400/40 bg-teal-400/10 px-2 py-0.5 text-[10px] font-black uppercase leading-none tracking-[0.15em] text-teal-200">AGPL-3.0</span>
            </div>
            <p className="mb-3 text-base leading-relaxed text-zinc-300">
              A free, open-source prompt and context optimizer. It sharpens your prompt before the model
              answers, saves tokens, and recovers from chat crashes. Works with Claude, ChatGPT and Gemini.
            </p>
            <p className="text-sm leading-relaxed text-zinc-400">
              Socratic prompting asks questions in one direction, teacher to student. Plato&apos;s dialectic
              had both sides refine each other. Co-Dialectic applies that to AI: your prompts get sharper,
              its answers get sharper, both improve in the same loop.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-300">
            View on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </a>

        <section className="mt-10" aria-labelledby="upstream-heading">
          <h2 id="upstream-heading" className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-teal-300">Upstream Contributions</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2" data-testid="upstream-contributions">
            <li className="glass-card border-white/10 p-5">
              <h3 className="mb-1.5 text-lg font-black text-white">Java / JAXB Specification</h3>
              <p className="text-sm leading-relaxed text-zinc-300">
                Named Java contributor (~2007 to 2009), resolving a platform-level defect in the JAXB toolchain.
              </p>
            </li>
            <li className="glass-card border-white/10 p-5">
              <h3 className="mb-1.5 text-lg font-black text-white">Spring Integration</h3>
              <p className="text-sm leading-relaxed text-zinc-300">
                Fixed bugs in Spring Integration, working directly with the specification lead.
              </p>
            </li>
          </ul>
        </section>
    </main>
  );
}
