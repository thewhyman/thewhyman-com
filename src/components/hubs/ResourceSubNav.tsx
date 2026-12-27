import React from 'react';
import Link from 'next/link';

export type SubNavKey = 'all' | 'ai' | 'crypto' | 'articles' | 'talks' | 'open-source';

const ITEMS: { key: SubNavKey; label: string; href: string }[] = [
  { key: 'all', label: 'All', href: '/resources' },
  { key: 'ai', label: 'AI Resources', href: '/ai' },
  { key: 'crypto', label: 'Crypto Resources', href: '/crypto' },
  { key: 'articles', label: 'Articles', href: '/resources#articles' },
  { key: 'talks', label: 'Talks', href: '/talks' },
  { key: 'open-source', label: 'Open Source', href: '/resources#open-source' },
];

/** Resources sub-nav strip (plain links in the static HTML, not hover-only). `current` marks the active tab. */
export default function ResourceSubNav({ current, className = '' }: { current: SubNavKey; className?: string }) {
  return (
    <nav aria-label="Resources" data-testid="resource-subnav" className={`flex items-center gap-3 ${className}`}>
      <span className="hidden shrink-0 text-[11px] font-bold uppercase tracking-[0.25em] text-[#68CFD2] sm:inline">Resources</span>
      <ul className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {ITEMS.map((i) => {
          const active = i.key === current;
          return (
            <li key={i.key} className="shrink-0">
              <Link
                href={i.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-block rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68CFD2] ${active ? 'border-[#68CFD2] bg-[#68CFD2] text-[#0C262A]' : 'border-[#3AA7AB]/30 text-[#9fc4c6] hover:border-[#68CFD2]/70 hover:text-white'}`}
              >
                {i.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
