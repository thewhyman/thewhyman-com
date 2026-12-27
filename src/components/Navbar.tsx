'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Sparkles, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAVBAR_EXTERNAL_LINKS } from '@/data/navbarExternalLinks';

const PRODUCTS = NAVBAR_EXTERNAL_LINKS.products;

/** Highlighted pill for the open-source product (shared by the desktop dropdown and the mobile accordion). */
function Badge({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-amber-400/60 bg-amber-400/15 px-2 py-0.5 text-[9px] font-black uppercase leading-none tracking-[0.15em] text-amber-300">
      {text}
    </span>
  );
}

type DropdownKey = 'about' | 'products' | 'writing' | 'guides';

// One class string for EVERY top-level desktop item (links and dropdown buttons) so they can never drift.
// Buttons do not inherit text-transform/font from their parent the way anchors do, so everything is explicit.
const NAV_ITEM =
  'font-sans text-[10px] font-black uppercase tracking-[0.2em] leading-4 text-zinc-500 transition-colors';
// Same idea for the mobile drawer's top-level rows.
const MOBILE_ITEM =
  'font-sans text-xl font-black uppercase tracking-[0.2em] leading-7 text-zinc-400 transition-all';

// One list drives the desktop dropdowns AND the mobile accordions so the two can never drift.
// WRITING & TALKS = what Anand produced. GUIDES = curated references (AI and Crypto, kept separate, never combined).
type NavGroup = { key: 'about' | 'writing' | 'guides'; label: string; hover: string; border: string; links: { label: string; href: string; sub?: string }[] };
export const NAV_GROUPS: NavGroup[] = [
  {
    key: 'about', label: 'About', hover: 'hover:text-teal-400', border: 'border-teal-400/20',
    links: [
      { label: 'Methodology', href: '/#methodology', sub: 'Why · How · What operating philosophy' },
      { label: 'Experience', href: '/#experience', sub: 'Roles, scope & regulated systems delivered' },
      { label: 'Selected Work', href: '/#dimensions', sub: 'Enterprise AI systems & leadership impact' },
    ],
  },
  {
    key: 'writing', label: 'Writing & Talks', hover: 'hover:text-purple-400', border: 'border-purple-400/20',
    links: [{ label: 'Articles', href: '/articles' }, { label: 'Talks', href: '/talks' }],
  },
  {
    key: 'guides', label: 'Guides', hover: 'hover:text-purple-400', border: 'border-purple-400/20',
    links: [{ label: 'AI Guide', href: '/ai' }, { label: 'Crypto Guide', href: '/crypto' }],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const desktopRef = useRef<HTMLDivElement | null>(null);

  // Escape closes any open dropdown; a press outside the desktop nav closes it too.
  useEffect(() => {
    if (!openDropdown) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenDropdown(null); };
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (desktopRef.current && !desktopRef.current.contains(e.target as Node)) setOpenDropdown(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, [openDropdown]);

  // Keyboard-initiated click (detail 0) toggles; a mouse click opens (hover already opened it, so toggling would flicker shut).
  function onTriggerClick(which: DropdownKey, e: React.MouseEvent) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown((cur) => (e.detail === 0 && cur === which ? null : which));
  }
  // Close when keyboard focus leaves the dropdown wrapper entirely.
  function onWrapperBlur(e: React.FocusEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenDropdown(null);
  }

  function openDrop(which: DropdownKey) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(which);
  }
  function closeDrop() {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  }
  function keepOpen() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }

  const renderDesktopGroup = (g: NavGroup) => (
          <div
            key={g.key}
            className="relative"
            onMouseEnter={() => openDrop(g.key)}
            onMouseLeave={closeDrop}
            onBlur={onWrapperBlur}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openDropdown === g.key}
              onClick={(e) => onTriggerClick(g.key, e)}
              className={`${NAV_ITEM} flex items-center gap-1 ${g.hover}`}
            >
              {g.label}
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${openDropdown === g.key ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {openDropdown === g.key && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  onMouseEnter={keepOpen}
                  onMouseLeave={closeDrop}
                  className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 ${g.links.some((t) => t.sub) ? 'w-72' : 'w-52'} bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl`}
                >
                  {g.links.map((t) => (
                    <Link
                      key={t.label}
                      href={t.href}
                      onClick={() => setOpenDropdown(null)}
                      className={`block px-4 py-3 rounded-xl ${g.key === 'about' ? 'hover:bg-teal-400/10 hover:text-teal-400' : 'hover:bg-purple-400/10 hover:text-purple-400'} text-[11px] font-black uppercase tracking-[0.15em] text-zinc-400 transition-colors`}
                    >
                      {t.label}
                      {t.sub ? <span className="mt-1 block text-[10px] font-medium normal-case tracking-normal text-zinc-500">{t.sub}</span> : null}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
  );

  const renderMobileGroup = (g: NavGroup) => (
              <div key={g.key} className="flex flex-col gap-0">
                <button
                  type="button"
                  aria-expanded={mobileExpanded === g.key}
                  onClick={() => setMobileExpanded(mobileExpanded === g.key ? null : g.key)}
                  className={`group flex items-center justify-between ${MOBILE_ITEM} ${g.hover}`}
                >
                  <span>{g.label}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${mobileExpanded === g.key ? `rotate-180 ${g.key === 'about' ? 'text-teal-400' : 'text-purple-400'}` : ''}`} />
                </button>
                <AnimatePresence>
                  {mobileExpanded === g.key && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className={`pt-4 pl-4 flex flex-col gap-4 border-l ${g.border} ml-2 mt-3`}>
                        {g.links.map((t) => (
                          <Link
                            key={t.label}
                            href={t.href}
                            onClick={() => setIsOpen(false)}
                            className={`text-base font-black uppercase tracking-[0.15em] text-zinc-400 ${g.key === 'about' ? 'hover:text-teal-400' : 'hover:text-purple-400'} transition-colors`}
                          >
                            {t.label}
                            {t.sub ? <span className="mt-1 block text-xs font-medium normal-case tracking-normal text-zinc-500">{t.sub}</span> : null}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
  );

  return (
    <nav className={`fixed top-0 w-full z-[100] px-4 sm:px-6 lg:px-8 xl:px-12 h-24 flex items-center justify-between border-b border-white/10 transition-all duration-300 ${isOpen ? 'bg-black' : 'bg-black/60 backdrop-blur-xl'}`}>

      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 md:gap-4 group z-[110] relative">
        <div className="text-2xl md:text-3xl font-black tracking-tighter transition-all group-hover:opacity-80">
          <span className="text-teal-400">THE</span>WHYMAN
        </div>
        <div className="hidden 2xl:block h-5 w-px bg-white/20" />
        <div className="hidden 2xl:block whitespace-nowrap text-[12px] md:text-[15px] font-black uppercase tracking-[0.3em] text-white group-hover:text-teal-400 transition-colors">
          Anand Vallamsetla
        </div>
      </Link>

      {/* Desktop nav */}
      <div ref={desktopRef} className="hidden min-[1180px]:flex gap-5 xl:gap-7 items-center whitespace-nowrap">
        {/* ABOUT dropdown (from NAV_GROUPS), then Products, then Writing & Talks / Guides */}
        {NAV_GROUPS.filter((g) => g.key === 'about').map(renderDesktopGroup)}

        {/* Products dropdown */}
        <div
          className="relative"
          onMouseEnter={() => openDrop('products')}
          onMouseLeave={closeDrop}
          onBlur={onWrapperBlur}
        >
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={openDropdown === 'products'}
            onClick={(e) => onTriggerClick('products', e)}
            className={`${NAV_ITEM} flex items-center gap-1 hover:text-amber-400`}
          >
            Products
            <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${openDropdown === 'products' ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {openDropdown === 'products' && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                onMouseEnter={keepOpen}
                onMouseLeave={closeDrop}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 whitespace-normal bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl"
              >
                {PRODUCTS.map((p) =>
                  p.href ? (
                    p.external ? (
                      <a
                        key={p.label}
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col gap-0.5 px-4 py-3 rounded-xl hover:bg-amber-400/10 transition-colors group"
                      >
                        <span className="flex items-center gap-2"><span className="text-[11px] font-black tracking-[0.15em] text-white group-hover:text-amber-400 transition-colors">{p.label}</span>{p.badge && <Badge text={p.badge} />}</span>
                        <span className="text-[10px] font-medium text-zinc-500 normal-case tracking-normal">{p.sub}</span>
                      </a>
                    ) : (
                      <Link
                        key={p.label}
                        href={p.href}
                        onClick={() => setOpenDropdown(null)}
                        className={`flex flex-col gap-0.5 px-4 py-3 rounded-xl hover:bg-amber-400/10 transition-colors group ${p.badge ? 'bg-amber-400/5 ring-1 ring-amber-400/30 mb-1' : ''}`}
                      >
                        <span className="flex items-center gap-2"><span className="text-[11px] font-black tracking-[0.15em] text-white group-hover:text-amber-400 transition-colors">{p.label}</span>{p.badge && <Badge text={p.badge} />}</span>
                        <span className="text-[10px] font-medium text-zinc-500 normal-case tracking-normal">{p.sub}</span>
                      </Link>
                    )
                  ) : (
                    <div key={p.label} className="flex flex-col gap-0.5 px-4 py-3 rounded-xl opacity-40 cursor-not-allowed">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-black tracking-[0.15em] text-zinc-400">{p.label}</span>
                        <span className="text-[9px] px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-500 normal-case tracking-normal">soon</span>
                      </div>
                      <span className="text-[10px] font-medium text-zinc-600 normal-case tracking-normal">{p.sub}</span>
                    </div>
                  )
                )}
                <div className="mt-2 border-t border-white/10 pt-2">
                  <Link
                    href="/products"
                    onClick={() => setOpenDropdown(null)}
                    className="flex flex-col gap-0.5 px-4 py-3 rounded-xl hover:bg-amber-400/10 transition-colors group"
                  >
                    <span className="text-[11px] font-black tracking-[0.15em] text-white group-hover:text-amber-400 transition-colors">All Products</span>
                    <span className="text-[10px] font-medium text-zinc-500 normal-case tracking-normal">Overview of ExponentialOS &amp; open source</span>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Writing & Talks and Guides dropdowns (from NAV_GROUPS) */}
        {NAV_GROUPS.filter((g) => g.key !== 'about').map(renderDesktopGroup)}

        {/* CTA hierarchy: MEET is a plain secondary link; FOLLOW is the one highlighted primary CTA, far right. */}
        <Link href="/meet" className={`${NAV_ITEM} hover:text-teal-400`}>Meet</Link>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('open-follow'))}
          className="rounded-xl bg-teal-400 px-4 py-3 font-sans text-[10px] font-black uppercase tracking-[0.2em] leading-4 text-black transition-colors hover:bg-white"
        >
          Follow
        </button>
      </div>

      {/* Mobile toggle */}
      <div className="min-[1180px]:hidden flex items-center gap-2 h-full z-[110]">
        <button
          type="button"
          onClick={() => { setIsOpen(false); window.dispatchEvent(new CustomEvent('open-follow')); }}
          className="rounded-lg bg-teal-400 px-3 py-2 text-[11px] font-black uppercase tracking-wider text-black"
        >
          Follow
        </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="p-2 relative text-zinc-400 hover:text-white transition-colors"
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 bg-[#050505] z-[90] pt-32 px-12 flex flex-col gap-8 overflow-y-auto"
          >
            <div className="text-[11px] font-black text-teal-400 tracking-[0.4em] uppercase mb-4 border-b border-white/5 pb-4">
              Directory
            </div>

            {NAV_GROUPS.filter((g) => g.key === 'about').map(renderMobileGroup)}

            {/* Products accordion */}
            <div className="flex flex-col gap-0">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'products'}
                onClick={() => setMobileExpanded(mobileExpanded === 'products' ? null : 'products')}
                className={`group flex items-center justify-between ${MOBILE_ITEM} hover:text-amber-400`}
              >
                <span>Products</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${mobileExpanded === 'products' ? 'rotate-180 text-amber-400' : ''}`} />
              </button>
              <AnimatePresence>
                {mobileExpanded === 'products' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 pl-4 flex flex-col gap-4 border-l border-amber-400/20 ml-2 mt-3">
                      {PRODUCTS.map((p) =>
                        p.href ? (
                          p.external ? (
                            <a
                              key={p.label}
                              href={p.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setIsOpen(false)}
                              className="flex flex-col"
                            >
                              <span className="flex items-center gap-2"><span className="text-base font-black uppercase tracking-[0.15em] text-zinc-400 hover:text-amber-400 transition-colors">{p.label}</span>{p.badge && <Badge text={p.badge} />}</span>
                              <span className="text-xs text-zinc-600 normal-case">{p.sub}</span>
                            </a>
                          ) : (
                            <Link
                              key={p.label}
                              href={p.href}
                              onClick={() => setIsOpen(false)}
                              className="flex flex-col"
                            >
                              <span className="flex items-center gap-2"><span className="text-base font-black uppercase tracking-[0.15em] text-zinc-400 hover:text-amber-400 transition-colors">{p.label}</span>{p.badge && <Badge text={p.badge} />}</span>
                              <span className="text-xs text-zinc-600 normal-case">{p.sub}</span>
                            </Link>
                          )
                        ) : (
                          <div key={p.label} className="flex flex-col opacity-40">
                            <div className="flex items-center gap-2">
                              <span className="text-base font-black uppercase tracking-[0.15em] text-zinc-500">{p.label}</span>
                              <span className="text-[9px] px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-500">soon</span>
                            </div>
                            <span className="text-xs text-zinc-600 normal-case">{p.sub}</span>
                          </div>
                        )
                      )}
                      <Link
                        href="/products"
                        onClick={() => setIsOpen(false)}
                        className="flex flex-col border-t border-white/10 pt-4"
                      >
                        <span className="text-base font-black uppercase tracking-[0.15em] text-zinc-400 hover:text-amber-400 transition-colors">All Products</span>
                        <span className="text-xs text-zinc-600 normal-case">Overview of ExponentialOS &amp; open source</span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Writing & Talks / Guides accordions (from NAV_GROUPS) */}
            {NAV_GROUPS.filter((g) => g.key !== 'about').map(renderMobileGroup)}

            <Link
              href="/meet"
              onClick={() => setIsOpen(false)}
              className={`group flex items-center justify-between ${MOBILE_ITEM} hover:text-teal-400`}
            >
              <span>Meet</span>
              <div className="w-8 h-px bg-teal-400/0 group-hover:w-12 group-hover:bg-teal-400 transition-all" />
            </Link>

            <div className="mt-8 pt-8 border-t border-white/5">
              <div className="text-[11px] font-black text-teal-400/50 tracking-[0.4em] uppercase mb-6">
                Systems Support
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  window.dispatchEvent(new CustomEvent('open-concierge'));
                }}
                className="group flex items-center gap-4 text-xl font-black uppercase tracking-[0.2em] text-teal-400 hover:text-white transition-all text-left"
              >
                <span>Ask Me Anything</span>
                <Sparkles className="w-5 h-5 animate-pulse" />
              </button>
            </div>

            <div className="mt-auto mb-12 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-black text-zinc-600 tracking-widest uppercase">The Architect</span>
                <span className="text-xl font-bold tracking-tight text-zinc-400">Anand Vallamsetla</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
