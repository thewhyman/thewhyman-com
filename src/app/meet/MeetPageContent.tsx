'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ChevronRight, MessageSquare, Zap, ShieldCheck, Briefcase } from 'lucide-react';
import Link from 'next/link';
import RelatedRail from '@/components/hubs/RelatedRail';

type EngagementCard = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  price: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  external: boolean;
  highlight: boolean;
  accent: string;
  preLink?: { href: string; label: string };
};

const ENGAGEMENT_CARDS: EngagementCard[] = [
  {
    icon: Briefcase,
    title: 'Recruiter Connect',
    price: 'Free · 30 min or 1 hr',
    description: 'For recruiters with a specific role that matches my background. Come with the JD and compensation range. No fishing expeditions.',
    ctaLabel: 'Book Recruiter Connect',
    preLink: { href: '#recruiter-faq', label: 'Before you book: what recruiters usually ask →' },
    ctaHref: 'https://app.reclaim.ai/m/anand-career',
    external: true,
    highlight: false,
    accent: 'amber',
  },
  {
    icon: Zap,
    title: 'Consulting',
    price: '$500/hr · 30 min or 1 hr',
    description: 'One focused hour on your hardest AI architecture, strategy, or product problem. Come prepared. Leave with a real answer, not a framework.',
    ctaLabel: 'Book Consulting',
    ctaHref: 'https://app.reclaim.ai/m/consult-anand',
    external: true,
    highlight: false,
    accent: 'emerald',
  },
  {
    icon: ShieldCheck,
    title: 'VIP & Friends',
    price: 'By invite · 15, 25 or 45 min',
    description: 'For people I know and trust. A dedicated slot to connect, think together, or just catch up — no agenda required.',
    ctaLabel: 'Book VIP & Friends',
    ctaHref: 'https://app.reclaim.ai/m/mtgs',
    external: true,
    highlight: false,
    accent: 'indigo',
  },
  {
    icon: MessageSquare,
    title: 'Intro',
    price: 'Free · 15 or 25 min',
    description: "No pitch, no fluff. Fifteen minutes to figure out if there's a real fit — for both of us. Come with a specific problem or question.",
    ctaLabel: 'Book Intro',
    ctaHref: 'https://app.reclaim.ai/m/intros',
    external: true,
    highlight: false,
    accent: 'teal',
  },
];

/** The Community Slot reuses the Consulting booking link (single source: the Consulting card above).
 *  Kept as a literal in the card because scripts/build-agent-surface.js parses ENGAGEMENT_CARDS from this file. */
const CONSULTING_BOOKING_URL = ENGAGEMENT_CARDS.find((c) => c.title === 'Consulting')?.ctaHref ?? '';

const ACCENT_STYLES: Record<string, { iconBg: string; iconBorder: string; iconText: string; titleText: string }> = {
  teal: {
    iconBg: 'bg-teal-500/10',
    iconBorder: 'border-teal-500/20',
    iconText: 'text-teal-400',
    titleText: 'text-teal-400',
  },
  emerald: {
    iconBg: 'bg-emerald-500/10',
    iconBorder: 'border-emerald-500/20',
    iconText: 'text-emerald-400',
    titleText: 'text-emerald-400',
  },
  indigo: {
    iconBg: 'bg-indigo-500/10',
    iconBorder: 'border-indigo-500/20',
    iconText: 'text-indigo-400',
    titleText: 'text-indigo-400',
  },
  amber: {
    iconBg: 'bg-amber-500/10',
    iconBorder: 'border-amber-500/20',
    iconText: 'text-amber-400',
    titleText: 'text-amber-400',
  },
};

const INTENT: Record<string, { eyebrow: string; line: string }> = {
  recruiter: {
    eyebrow: 'For hiring teams',
    line: 'Senior engineering leadership, applied AI architecture and forward-deployed roles. Happy to talk scope and fit before anything formal — and Ask Me Anything can answer most screening questions right now.',
  },
  collaborator: {
    eyebrow: 'For builders',
    line: 'Agentic systems, harness architecture, evals and 0→1 product work. If you are building in this space, I would rather compare notes than pitch.',
  },
  consulting: {
    eyebrow: 'For advisory work',
    line: 'AI strategy, evaluation architecture and engineering governance — including how to put quality gates into a delivery pipeline without slowing it down.',
  },
};

function IntentBanner() {
  const [intent, setIntent] = React.useState<string | null>(null);
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const as = new URLSearchParams(window.location.search).get('as');
    if (as && INTENT[as]) setIntent(as);
  }, []);
  if (!intent) return null;
  const i = INTENT[intent];
  return (
    <div className="max-w-2xl mx-auto mb-10 rounded-xl border border-teal-500/25 bg-teal-500/[0.05] px-5 py-4 text-left">
      <div className="text-[10px] font-black tracking-[0.2em] text-teal-400 uppercase mb-1.5">{i.eyebrow}</div>
      <p className="text-sm text-zinc-300 leading-relaxed">{i.line}</p>
    </div>
  );
}

export default function MeetPageContent({ children }: { children?: React.ReactNode }) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <main className="relative min-h-screen pt-24 pb-20 px-6 overflow-hidden bg-[#050505] text-zinc-100">
      {/* Dynamic Background Effects */}
      <div className="absolute top-0 -left-1/4 w-[800px] h-[800px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -right-1/4 w-[600px] h-[600px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

      <header className="relative z-10 pt-24 pb-12 px-2 md:px-8">
        <div className="max-w-screen-xl mx-auto flex flex-col items-center text-center">
          <IntentBanner />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-teal-400 tracking-[0.3em] uppercase"
          >
            BOOK A MEETING • ANAND VALLAMSETLA
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight mb-8 leading-[0.9]"
          >
            Let&apos;s <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 drop-shadow-[0_0_40px_rgba(52,211,153,0.3)]">
              Connect
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl text-lg md:text-xl text-zinc-400 mb-16 leading-relaxed"
          >
            I guard my calendar the way I guard production systems — no waste, no noise. The pricing is intentional: it signals that your time matters too. Show up prepared and we&apos;ll move fast.
          </motion.p>

          <p className="-mt-8 mb-16 text-sm text-zinc-500">
            Proof of work: taught AI to 1,500+ Fortune 500 executives at UC Berkeley Executive Education.{' '}
            <Link href="/ai" className="font-bold text-teal-400 underline underline-offset-4 hover:text-teal-300">See the AI Guide I share with them →</Link>
          </p>
        </div>
      </header>

      {/* Engagement Cards */}
      <section aria-labelledby="engagement-heading" className="relative z-10 px-2 md:px-8">
        <h2
          id="engagement-heading"
          className="max-w-screen-xl mx-auto mb-10 text-2xl md:text-3xl font-black tracking-tight text-zinc-100"
        >
          How would you like to connect?
        </h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {ENGAGEMENT_CARDS.map((card) => {
            const Icon = card.icon;
            const accent = ACCENT_STYLES[card.accent];
            const cardClasses = [
              'bg-white/5 border rounded-2xl p-8 flex flex-col group transition-all',
              card.highlight
                ? 'border-teal-500/30 shadow-[0_0_40px_rgba(20,184,166,0.1)] md:scale-[1.04] hover:border-teal-400/50'
                : 'border-white/10 hover:border-white/20',
            ].join(' ');

            return (
              <motion.div key={card.title} variants={itemVariants} className={cardClasses}>
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 border ${accent.iconBg} ${accent.iconBorder} group-hover:scale-110 transition-transform`}
                >
                  <Icon className={`w-7 h-7 ${accent.iconText}`} />
                </div>

                <h3 className={`text-2xl font-bold mb-3 uppercase tracking-tighter ${accent.titleText}`}>
                  {card.title}
                </h3>

                <div className="inline-flex self-start items-center px-3 py-1 mb-6 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-zinc-300 tracking-[0.2em] uppercase">
                  {card.price}
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed mb-10 flex-1">{card.description}</p>

                {card.preLink ? (
                  <a
                    href={card.preLink.href}
                    data-testid="recruiter-faq-jump"
                    className="mb-4 self-start text-sm font-bold text-teal-400 underline underline-offset-4 hover:text-teal-300"
                  >
                    {card.preLink.label}
                  </a>
                ) : null}

                {card.external ? (
                  <a
                    href={card.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 px-6 rounded-xl bg-teal-500 text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-emerald-400 transition-all"
                  >
                    {card.ctaLabel}
                    <ChevronRight className="w-4 h-4" />
                  </a>
                ) : (
                  <a
                    href={card.ctaHref}
                    className={`h-12 px-6 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${
                      card.highlight
                        ? 'bg-teal-500 text-black hover:bg-emerald-400'
                        : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                    }`}
                  >
                    {card.ctaLabel}
                    <ChevronRight className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs font-bold text-zinc-500 tracking-[0.3em] uppercase mt-16"
        >
          All sessions remote • Book at thewhyman.bio • Time is the only non-renewable resource
        </motion.p>
      </section>

      {/* Community Slot: sits right below the booking cards, above the FAQ. Linked from the Follow modal via /meet#community. */}
      <section
        id="community"
        aria-labelledby="community-heading"
        className="relative z-10 mx-auto mt-20 max-w-screen-xl scroll-mt-24 px-2 md:px-8"
      >
        <div className="rounded-2xl border border-teal-500/30 bg-teal-500/[0.05] p-6 md:p-10 shadow-[0_0_40px_rgba(20,184,166,0.08)]">
          <div className="inline-flex items-center px-3 py-1 mb-4 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-teal-400 tracking-[0.2em] uppercase">
            Limited community slots each month
          </div>
          <h2 id="community-heading" className="text-2xl md:text-3xl font-black tracking-tight text-zinc-100 mb-2">
            Community Slot: a free 30-min session
          </h2>
          <p className="text-sm text-zinc-400 mb-6 max-w-2xl">
            For people who follow and share the work. Career advice, choosing a college major, startup advice, or AI tech advice.
          </p>
          <ol className="grid gap-3 mb-8 max-w-2xl text-sm text-zinc-300">
            <li className="flex gap-3">
              <span className="font-black text-teal-400">1.</span>
              <span>
                Follow all 5 channels.{' '}
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event('open-follow'))}
                  className="font-bold text-teal-400 underline underline-offset-4 hover:text-teal-300"
                >
                  Open the Follow window →
                </button>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-black text-teal-400">2.</span>
              <span>Reshare 1 piece of content on LinkedIn or X (your main network).</span>
            </li>
            <li className="flex gap-3">
              <span className="font-black text-teal-400">3.</span>
              <span>Book your free 30-min session: Career Advice, Choosing a College Major, Startup Advice, or AI Tech Advice.</span>
            </li>
          </ol>
          <p className="mb-3 text-xs text-zinc-400">
            In the booking note, drop your social handle or the link to your reshare.
          </p>
          <a
            href={CONSULTING_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="community-book"
            className="h-12 px-6 rounded-xl bg-teal-500 text-black font-black text-xs uppercase tracking-widest inline-flex w-full sm:w-auto items-center justify-center gap-3 hover:bg-emerald-400 transition-all"
          >
            Book Community Slot
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Server-rendered FAQ, passed in from the server page so its 13 answers
          ship in the static HTML rather than behind this client boundary. */}
      {children}


      <section className="relative z-10 mx-auto mt-20 max-w-screen-xl px-2 md:px-8">
        <RelatedRail />
      </section>

      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
    </main>
  );
}
