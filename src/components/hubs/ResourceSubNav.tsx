import React from 'react';
import Link from 'next/link';

export type SubNavKey = 'all' | 'ai' | 'crypto' | 'articles' | 'talks' | 'open-source';

type Item = { key: SubNavKey; label: string; href: string };
/** Two clearly separate groups: what I produced vs. curated references (AI and Crypto Guides are never combined). */
const GROUPS: { label: string; items: Item[] }[] = [
  {
    label: 'Writing & Talks',
    items: [
      { key: 'articles', label: 'Articles', href: '/articles' },
      { key: 'talks', label: 'Talks', href: '/talks' },
      { key: 'open-source', label: 'Open Source', href: '/resources#open-source' },
    ],
  },
  {
    label: 'Guides',
    items: [
      { key: 'ai', label: 'AI Guide', href: '/ai' },
      { key: 'crypto', label: 'Crypto Guide', href: '/crypto' },
    ],
  },
];

/** Resources sub-nav strip (plain links in the static HTML, not hover-only). `current` marks the active tab. */
export default function ResourceSubNav({ current, className = '' }: { current: SubNavKey; className?: string }) {
  const link = (i: Item) => {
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
  };
  return (
    <nav aria-label="Resources" data-testid="resource-subnav" className={`no-scrollbar flex items-center gap-x-5 gap-y-2 overflow-x-auto pb-1 ${className}`}>
      <Link
        href="/resources"
        aria-current={current === 'all' ? 'page' : undefined}
        className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68CFD2] ${current === 'all' ? 'border-[#68CFD2] bg-[#68CFD2] text-[#0C262A]' : 'border-[#3AA7AB]/30 text-[#9fc4c6] hover:border-[#68CFD2]/70 hover:text-white'}`}
      >
        Overview
      </Link>
      {GROUPS.map((g) => (
        <div key={g.label} className="flex shrink-0 items-center gap-2 border-l border-[#3AA7AB]/25 pl-5">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#68CFD2]">{g.label}</span>
          <ul className="flex gap-2">{g.items.map(link)}</ul>
        </div>
      ))}
    </nav>
  );
}
