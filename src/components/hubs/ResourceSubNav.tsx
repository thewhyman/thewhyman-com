import React from 'react';
import Link from 'next/link';

export type SubNavKey = 'ai' | 'crypto' | 'articles' | 'talks';

type Item = { key: SubNavKey; label: string; href: string };
/** Two groups that are NEVER shown together: what I produced vs. curated references (AI and Crypto Guides are never combined with Writing & Talks). */
const GROUPS: { label: string; items: Item[] }[] = [
  {
    label: 'Writing & Talks',
    items: [
      { key: 'articles', label: 'Articles', href: '/articles' },
      { key: 'talks', label: 'Talks', href: '/talks' },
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

/** In-page switcher for ONE group only: the group that contains `current`. No Overview, no cross-group links (plain links in the static HTML, not hover-only). */
export default function ResourceSubNav({ current, className = '' }: { current: SubNavKey; className?: string }) {
  const group = GROUPS.find((g) => g.items.some((i) => i.key === current));
  if (!group) return null;
  return (
    <nav aria-label={group.label} data-testid="resource-subnav" className={`no-scrollbar flex items-center gap-x-5 gap-y-2 overflow-x-auto pb-1 ${className}`}>
      <div className="flex shrink-0 items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#68CFD2]">{group.label}</span>
        <ul className="flex gap-2">
          {group.items.map((i) => {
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
      </div>
    </nav>
  );
}
