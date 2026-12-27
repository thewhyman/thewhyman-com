'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Cpu, Rocket, Users, ChevronRight, ShieldCheck, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import InlineSubscribe from '../components/InlineSubscribe';
import CredentialStrip from '../components/CredentialStrip';
import ProofBar from '../components/ProofBar';
import CareerTimeline from '../components/CareerTimeline';

/** Compact pointers out to the rest of the site. One line each; the dedicated pages own the detail. */
const POINTERS = [
  {
    id: 'products',
    kicker: 'PRODUCTS',
    title: 'ExponentialOS & open source',
    blurb: 'xHumanOS for careers, xTeamOS for teams, and Co-Dialectic, a free open-source prompt optimizer.',
    links: [
      { label: 'All Products', href: '/products' },
      { label: 'Open Source', href: '/open-source' },
    ],
  },
  {
    id: 'thought-leadership',
    kicker: 'WRITING & TALKS',
    title: 'Articles and keynotes',
    blurb: 'Essays on agentic harnesses and evaluation, plus talks on applied AI and the future of work.',
    links: [
      { label: 'Articles', href: '/articles' },
      { label: 'Talks', href: '/talks' },
    ],
  },
  {
    id: 'guides',
    kicker: 'GUIDES',
    title: 'AI and Crypto guides',
    blurb: 'Curated books, courses and talks shared with UC Berkeley Executive Education cohorts, and a guided crypto reading path.',
    links: [
      { label: 'AI Guide', href: '/ai' },
      { label: 'Crypto Guide', href: '/crypto' },
    ],
  },
  {
    id: 'meet',
    kicker: 'MEET',
    title: 'Work with me',
    blurb: 'Hiring, advising, investing or collaborating: grab time directly.',
    links: [{ label: 'Meet', href: '/meet' }],
  },
];

const WORK = [
  { id: 'build', title: 'BUILD', icon: Cpu, href: '/build-details', blurb: 'Architecting reliability-first AI systems and evaluation-driven agent platforms. ex-Google engineering leader.' },
  { id: 'invent', title: 'INVENT', icon: Rocket, href: '/invent-details', blurb: 'Founder, ExponentialOS. Patent filed (exponential OS architecture). 10x Hackathon Champion. Compressing a 6-month cycle to 30 seconds.' },
  { id: 'lead', title: 'LEAD', icon: Users, href: '/lead-details', blurb: 'Berkeley Haas EMBA. UC Berkeley Faculty — 1,500+ Fortune 500 executives taught AI systems. Leading 50+ engineers at scale. $40B Google portfolio.' },
];

const FPO_PILLARS = [
  { kicker: 'In the field', line: 'Find the real use case, stop the wrong one on data.' },
  { kicker: 'At the platform', line: "Turn one team's fix into a shared capability." },
  { kicker: 'In the org', line: 'Hire and grow builders, make the bar measurable.' },
];

function PointerCard({ p }: { p: (typeof POINTERS)[number] }) {
  return (
    <div id={p.id} className="glass-card p-5 border-white/10 flex flex-col">
      <div className="text-xs font-black text-teal-300 tracking-[0.2em] uppercase mb-2">{p.kicker}</div>
      <h3 className="text-lg font-bold text-white mb-1.5 leading-tight">{p.title}</h3>
      <p className="text-zinc-300 text-sm leading-relaxed mb-4 flex-1">{p.blurb}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {p.links.map((l) => (
          l.href.startsWith('http') ? (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-xs font-black text-teal-300 uppercase tracking-widest inline-flex items-center gap-1 hover:text-white transition-colors">
              {l.label} <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link key={l.href} href={l.href} className="text-xs font-black text-teal-300 uppercase tracking-widest inline-flex items-center gap-1 hover:text-white transition-colors">
              {l.label} <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )
        ))}
      </div>
    </div>
  );
}

export default function HeroPage() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.3 } 
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <main className="relative min-h-screen pt-24 pb-12 px-4 sm:px-6 overflow-hidden bg-[#050505] text-zinc-100">
      {/* Dynamic Background Effects */}
      <div className="absolute top-0 -left-1/4 w-[800px] h-[800px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -right-1/4 w-[600px] h-[600px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Hero Content */}
      <header className="relative z-10 pt-2 pb-8 px-2 sm:px-8">
        <div className="max-w-screen-xl mx-auto flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-center gap-2 mb-5 px-4 py-1.5 rounded-2xl sm:rounded-full bg-white/5 border border-white/10 text-[11px] font-black text-teal-300 tracking-[0.12em] sm:tracking-[0.25em] uppercase text-center"
          >
            THE WHY MAN • EX-AI FUND EIR WITH ANDREW NG • EX-GOOGLE • FOUNDER, EXPONENTIALOS • BERKELEY HAAS EMBA
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[2rem] sm:text-5xl lg:text-6xl font-black tracking-tight mb-4 leading-[1.02]"
          >
            <span className="block [text-wrap:balance]">I DON&apos;T JUST BUILD AI PRODUCTS.</span>
            <span className="block [text-wrap:balance] text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 drop-shadow-[0_0_40px_rgba(52,211,153,0.3)]">I BUILD THE SYSTEMS THAT BUILD THEM.</span>
          </motion.h1>

          {/* The name carries a connotation problem — "Why" reads as challenging authority.
              This resolves it in the same beat the visitor reads the name in the badge above,
              rather than two screens down in the methodology section. */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="max-w-3xl text-base sm:text-xl text-teal-200 mb-3 leading-snug font-medium [text-wrap:balance]"
          >
            The &ldquo;why&rdquo; is curiosity &mdash; never challenge. It&apos;s how I get to root cause.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl text-base md:text-lg text-zinc-300 mb-6 leading-relaxed"
          >
            Most recently Engineer in Residence at AI Fund, the venture studio founded by <span className="text-zinc-200 font-semibold whitespace-nowrap">Andrew Ng</span> (Google Brain, Coursera). Ex-Google: 6 years across a ~$40B portfolio, $500M+ ROI. Founder of <span className="text-zinc-200 font-semibold">ExponentialOS</span>, a multi-agent harness with a constitution, agentic memory, model routing and composable skills. Berkeley Haas EMBA and UC Berkeley Executive Education faculty.
          </motion.p>

          <div className="flex flex-col md:flex-row gap-3 md:gap-6 w-full md:w-auto px-2 md:px-0">
            <Link href="/meet" className="h-12 px-10 rounded-xl bg-teal-500 text-black font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 hover:bg-emerald-400 transition-all w-full md:w-auto">
              Book a Meeting <ChevronRight className="w-4 h-4" />
            </Link>
            <Link href="/#dimensions" className="h-12 px-10 rounded-xl bg-white/5 border border-white/10 text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 hover:bg-white/10 transition-all w-full md:w-auto">
              See Selected Work <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 w-full"
          >
            <CredentialStrip />
            <ProofBar />
          </motion.div>
        </div>
      </header>

      {/* Methodology Section */}
      <section id="methodology" className="scroll-mt-20 relative z-10 py-12 sm:py-16 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="text-xs font-black text-teal-300 tracking-[0.22em] uppercase mb-3">THE CURIOUS WHY METHOD</div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight text-white [text-wrap:balance]">Why is reliability a byproduct of profound curiosity?</h2>
              <div className="space-y-5 text-zinc-300 leading-relaxed text-base sm:text-lg">
                <p>
                  As an Engineering Leader, I have found that the most complex technical challenges—from managing $40B portfolios at Google to compressing supply chain recall from months to seconds—are solved by identifying the core &ldquo;Why.&rdquo;
                  <br /><br />
                  <span className="text-teal-400/80 italic">To be clear: this is a strictly curious &ldquo;Why&rdquo;. It is never about challenging authority or arrogance. It is a relentless drive to drill down to the fundamental root cause and fix the broken system.</span>
                </p>
                <p>
                  The method is to build the harness before the product: governance that enforces engineering invariants as gates, memory that carries context across sessions, and evals fixed before any code is written. A change ships only if it beats baseline. That is how I ship outcomes rather than features.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-card p-6 sm:p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck className="w-32 h-32 text-teal-400 rotate-12" />
              </div>
              <div className="space-y-6">
                   <div className="flex gap-4 items-start">
                     <span className="text-teal-400 font-black text-xl">01</span>
                     <p className="font-bold text-white uppercase tracking-tight">Question the baseline before you scale.</p>
                   </div>
                   <div className="flex gap-4 items-start">
                     <span className="text-teal-400 font-black text-xl">02</span>
                     <p className="font-bold text-white uppercase tracking-tight">Design for reliability at every failure mode.</p>
                   </div>
                   <div className="flex gap-4 items-start">
                     <span className="text-teal-400 font-black text-xl">03</span>
                     <p className="font-bold text-white uppercase tracking-tight">Outcome-driven engineering, not just feature delivery.</p>
                   </div>
              </div>
            </motion.div>
          </div>

          {/* Field / Platform / Org: how the method shows up across an AI engineering org */}
          <div data-testid="field-platform-org" className="mt-10 sm:mt-12">
            <div className="text-xs font-black text-teal-300 tracking-[0.22em] uppercase mb-1 text-center">ACROSS AN AI ENGINEERING ORG</div>
            <p className="text-center text-sm text-zinc-400 mb-5">Field, platform, org</p>
            <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {FPO_PILLARS.map((p, i) => (
                <li key={p.kicker} className="glass-card p-5 border-white/10 text-center">
                  <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full border border-teal-500/40 text-sm font-black text-teal-400">{i + 1}</div>
                  <div className="text-xs font-black text-teal-300 tracking-[0.2em] uppercase mb-1.5">{p.kicker}</div>
                  <p className="text-base font-semibold leading-snug text-zinc-100">{p.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CareerTimeline />

      {/* Selected Work: Build / Invent / Lead (ids and routes unchanged) */}
      <section id="dimensions" className="scroll-mt-20 relative z-10 py-12 sm:py-16 px-2 sm:px-8">
        <div className="max-w-6xl mx-auto mb-8 text-center">
          <div className="text-xs font-black text-teal-300 tracking-[0.22em] uppercase mb-1">BUILD · INVENT · LEAD</div>
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-white">Selected Work</h2>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {WORK.map((w, i) => (
            <motion.div key={w.id} id={w.id} custom={i} variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass-card p-6 group hover:border-teal-500/40 transition-all border-white/10 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center border border-teal-500/20">
                  <w.icon className="text-teal-300 w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-teal-300">{w.title}</h3>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed mb-5 flex-1">{w.blurb}</p>
              <Link href={w.href} className="text-xs font-black text-teal-300 uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                View Selected Work <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pointers out to the rest of the site (id kept as #resources for old backlinks). One teaser each; the dedicated pages own the detail. */}
      <section id="resources" className="relative z-10 px-2 sm:px-8 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-xs font-black text-teal-300 tracking-[0.22em] uppercase mb-4 text-center">GO DEEPER</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {POINTERS.map((p) => <PointerCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      {/* The one subscribe card on the page (anchor id kept as #subscribe). The floating Follow widget covers every other channel. */}
      <section id="subscribe" className="relative z-10 px-2 sm:px-8 pb-8">
        <div className="max-w-6xl mx-auto">
          <InlineSubscribe className="my-0" />
        </div>
      </section>

      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
    </main>
  );
}
