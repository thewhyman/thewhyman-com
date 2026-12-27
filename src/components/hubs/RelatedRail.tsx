import React from 'react';
import { HUB_ORDER, type HubKey } from '@/data/hubs';
import HubCard from './HubCard';

/** "More from The Why Man": three hub cards, never the page you are already on. */
export default function RelatedRail({ current, heading = 'More from The Why Man', className = '' }: { current?: HubKey; heading?: string; className?: string }) {
  // The AI and Crypto Guides are kept completely separate: a guide's rail never points at its sibling guide.
  const sibling: HubKey | undefined = current === 'ai' ? 'crypto' : current === 'crypto' ? 'ai' : undefined;
  const keys = HUB_ORDER.filter((k) => k !== current && k !== sibling).slice(0, 3);
  return (
    <section aria-label={heading} className={className} data-testid="related-rail">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#68CFD2]">{heading}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {keys.map((k) => <HubCard key={k} hub={k} />)}
      </div>
    </section>
  );
}
