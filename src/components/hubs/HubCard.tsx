import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HUBS, type HubKey } from '@/data/hubs';

/** Image card linking to one hub. Plain <a>/<img> in the static HTML so crawlers and no-JS visitors see the link. */
export default function HubCard({ hub }: { hub: HubKey }) {
  const h = HUBS[hub];
  return (
    <Link href={h.href} className="group flex flex-col overflow-hidden rounded-2xl border border-[#3AA7AB]/25 bg-[#0C262A]/70 transition-colors hover:border-[#68CFD2]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68CFD2]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={h.image} alt={h.imageAlt} width={1200} height={630} loading="lazy" className="aspect-[1200/630] w-full object-cover" />
      <span className="flex flex-1 flex-col gap-1 p-4">
        <span className="flex items-center justify-between gap-2 text-base font-extrabold text-white group-hover:text-[#68CFD2]">
          {h.label}
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#3AA7AB]" aria-hidden="true" />
        </span>
        <span className="text-xs leading-relaxed text-[#9fc4c6]">{h.blurb}</span>
      </span>
    </Link>
  );
}
