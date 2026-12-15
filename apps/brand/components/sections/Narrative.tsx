import React from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import PressBoilerplate from './PressBoilerplate';
import { Shield, Cpu, Activity, Wrench } from 'lucide-react';

const pillars = [
  {
    Icon: Shield,
    title: 'Open Standards',
    body: 'Built on transparent, auditable foundations that eliminate vendor lock-in.',
  },
  {
    Icon: Cpu,
    title: 'Deterministic Craft',
    body: 'Predictable, production-hardened workflows engineered for mission-critical teams.',
  },
  {
    Icon: Activity,
    title: 'Clear Observability',
    body: 'Actionable diagnostics and real-time visibility across every system boundary.',
  },
  {
    Icon: Wrench,
    title: 'Developer Autonomy',
    body: 'Frictionless CLI tooling and golden paths that respect engineering focus.',
  },
];

export default function Narrative() {
  return (
<section id="about" className="space-y-5 scroll-mt-24">
  <SectionHeader
    title="Brand Foundation, Mission & Press Kit"
    subtitle="Official press boilerplate, naming rules, and Broadsage's architectural foundation"
    badge="Press & Mission"
  />

  {/* 1-Click Copy Press Boilerplate Studio */}
  <PressBoilerplate />

  {/* Architectural Mission & Enterprise Open Source Card */}
  <div className="mt-5 sm:mt-6 panel-sheen p-4 sm:p-6 space-y-4">
    <div className="flex items-center justify-between flex-wrap gap-2">
      <h3 className="text-base sm:text-lg font-bold text-foreground">
        Enterprise Mission &amp; Application Architecture
      </h3>
      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-secondary text-secondary-foreground border border-border-strong">
        The Open-Source Way
      </span>
    </div>

    {/* Mission & Vision Side-by-Side */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border border-l-4 border-l-primary shadow-sm space-y-1">
        <span className="text-xs font-mono font-bold text-brand uppercase tracking-wider block">
          Mission
        </span>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Broadsage is an enterprise open-source software company delivering production-grade applications, managed cloud platforms, and developer infrastructure solutions. Following the enterprise open-source model, Broadsage transforms distributed open-source stacks into hardened, production-ready architectures backed by enterprise support—empowering engineering freedom without vendor lock-in.
        </p>
      </div>

      <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border border-l-4 border-l-foreground shadow-sm space-y-1">
        <span className="text-xs font-mono font-bold text-foreground uppercase tracking-wider block">
          Vision
        </span>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <em>“Broad Vision, Sage Guidance — Open to Everyone.”</em> To be the global leader and trusted enterprise open-source software company developing sovereign applications. By uniting radical open-source transparency with calm, authoritative architectural guidance, Broadsage ensures that the future of software engineering remains open, sovereign, and accessible to all developers.
        </p>
      </div>
    </div>

    {/* 4 Architectural Pillars Grid (Calm Monochrome Chrome) */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-1">
      {pillars.map(({ Icon, title, body }) => (
        <div key={title} className="p-3 rounded-lg bg-card border border-border space-y-1.5 shadow-2xs">
          <div className="flex items-center gap-2 text-foreground">
            <Icon className="w-4 h-4 text-brand flex-shrink-0" />
            <h4 className="text-xs font-bold">{title}</h4>
          </div>
          <p className="text-[11px] text-muted-foreground leading-normal">{body}</p>
        </div>
      ))}
    </div>

    {/* Concise Trademark & Fair-Use Note */}
    <div className="pt-3 border-t border-border text-[11px] text-muted-foreground flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <span>
        <strong className="text-foreground">Trademark &amp; Fair Use:</strong> You may use Broadsage marks to reference Broadsage software or link to broadsage.com.
      </span>
      <span>
        Do not imply endorsement or partnership without written approval (<a href="mailto:brand@broadsage.com" className="font-mono text-brand hover:underline">brand@broadsage.com</a>).
      </span>
    </div>
  </div>
</section>
  );
}
