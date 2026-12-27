import React from 'react';
import { Trophy } from 'lucide-react';
import DetailShell, { ProjectCard, SectionLabel } from '../../components/DetailShell';
import canonicalData from '../../../data/canonical.json';

export default function InventDetails() {
  return (
    <DetailShell
      current="invent"
      eyebrowExtra="10x Hackathon Champion"
      title="Winning at the Speed of AI."
      sub="I specialize in the 0-to-1 phase. My focus is on synthesizing complex technologies—AI, Blockchain, Distributed Systems—into high-velocity market solutions."
      ctaTitle="Have a moonshot in mind?"
      ctaBody="I architect at the boundary of what exists and what is next — and I test it before I scale it. Two product bets built from zero at Andrew Ng's studio, validated against ~150 companies, one killed on evidence. Let's build the future why."
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {canonicalData.tracks.invent.wins.map((w, idx) => <ProjectCard key={idx} p={w} />)}
      </div>

      <SectionLabel>The Winner&apos;s Circle: Continuous Innovation Ledger</SectionLabel>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {canonicalData.tracks.invent.awards.map((win, idx) => (
          <div key={idx} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-start gap-3">
              <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-zinc-100">{win.title}</h3>
                <p className="mt-0.5 text-sm text-zinc-300">{win.context}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DetailShell>
  );
}
