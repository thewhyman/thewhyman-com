import React from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import DetailShell, { ProjectCard, SectionLabel } from '../../components/DetailShell';
import canonicalData from '../../../data/canonical.json';

export default function BuildDetails() {
  return (
    <DetailShell
      current="build"
      title="Reliability-First AI Architectures."
      sub="I don't build models; I build the systems that prove models work. I built my own multi-agent harness — Exponential OS — with a constitution enforcing engineering invariants, an agentic memory layer for context management, model routing, and composable skills. Then I used it to ship real product."
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {canonicalData.tracks.build.projects.map((p, idx) => <ProjectCard key={idx} p={p} />)}
      </div>

      <SectionLabel>Published Thought Leadership: The Applied AI Philosophy</SectionLabel>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {canonicalData.tracks.build.publications.map((pub, idx) => (
          <a key={idx} href={pub.link} target="_blank" rel="noopener noreferrer" className="group glass-card flex items-center gap-4 border-white/10 p-5 transition-colors hover:border-teal-500/40">
            <ShieldCheck className="h-6 w-6 shrink-0 text-teal-300" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold leading-snug text-white transition-colors group-hover:text-teal-300">{pub.title}</h3>
              <p className="mt-0.5 text-sm text-zinc-400">Published: {pub.date}</p>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-colors group-hover:text-teal-300" aria-hidden="true" />
          </a>
        ))}
      </div>
    </DetailShell>
  );
}
