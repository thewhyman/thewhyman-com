import React from 'react';
import { ArrowUpRight, BarChart, BookOpen, Globe } from 'lucide-react';
import DetailShell, { ProjectCard, SectionLabel } from '../../components/DetailShell';
import canonicalData from '../../../data/canonical.json';

const PILLARS = [
  { icon: Globe, title: 'Global Operations', body: 'Managing distributed resources across geographic boundaries with unified architectural standards.' },
  { icon: BarChart, title: 'Financial Rigor', body: 'Connecting engineering health directly to P&L outcomes. Validated $500M+ ROI delivery.' },
  { icon: BookOpen, title: 'AI Governance', body: 'Bridging the gap between frontier AI capability and corporate risk management.' },
];

export default function LeadDetails() {
  return (
    <DetailShell
      current="lead"
      title="Organizational Scale & Global Strategy."
      sub="Directing cross-functional organizations to solve multi-billion dollar problems. My leadership is defined by technical rigor, operational efficiency, and a commitment to educating the next generation of AI leaders."
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {canonicalData.tracks.lead.projects.map((r, idx) => <ProjectCard key={idx} p={r} />)}
      </div>

      <SectionLabel>Strategic Framework: The Executive Toolkit</SectionLabel>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PILLARS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <div className="mb-2 flex items-center gap-2.5">
              <Icon className="h-5 w-5 text-teal-300" aria-hidden="true" />
              <h3 className="text-base font-bold text-white">{title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-zinc-300">{body}</p>
          </div>
        ))}
      </div>

      <SectionLabel>Education &amp; Influence: Teaching the Next Wave</SectionLabel>
      <a
        href="https://em-executive.berkeley.edu/artificial-intelligence-business-strategies"
        target="_blank"
        rel="noopener noreferrer"
        className="group glass-card flex items-center gap-4 border-white/10 p-5 transition-colors hover:border-teal-500/40"
      >
        <BookOpen className="h-6 w-6 shrink-0 text-teal-300" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold text-white transition-colors group-hover:text-teal-300">UC Berkeley Executive Education: AI Strategy.</h3>
          <p className="mt-0.5 text-sm text-zinc-300">Instructor for AI, ML, and Emerging Technologies. Taught over 1,500 senior leaders across the globe.</p>
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-colors group-hover:text-teal-300" aria-hidden="true" />
      </a>
    </DetailShell>
  );
}
