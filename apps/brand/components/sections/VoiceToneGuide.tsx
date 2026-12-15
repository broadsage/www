import React from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import { MessageSquareCode, ShieldCheck, Terminal, Compass, Check, X } from 'lucide-react';

const pillars = [
  {
    Icon: MessageSquareCode,
    title: '1. Direct & Code-First',
    body: 'Lead with architecture, command flags, and code snippets before explanations. Never bury the solution behind conversational fluff.',
  },
  {
    Icon: ShieldCheck,
    title: '2. Calm & Authoritative',
    body: 'Sage guidance is reassuring and grounded. Frame errors as diagnostic data, not disasters. Never sound panicked, frantic, or patronizing.',
  },
  {
    Icon: Terminal,
    title: '3. Open-Source Sovereign',
    body: 'Celebrate open standards, local development freedom, and transparent code. Avoid proprietary lock-in terminology or opaque vendor claims.',
  },
  {
    Icon: Compass,
    title: '4. Honest About Trade-Offs',
    body: 'Real platform engineering involves compromises. State latency, memory overhead, and constraints openly rather than promising "magic".',
  },
];

const voiceExamples = [
  {
    context: 'CLI & Terminal',
    caption: 'Command completions & output',
    avoidLabel: 'AVOID (Corporate Hype)',
    avoidQuote: '"✨ Magic! Your awesome super-app is ready to fly!"',
    preferredLabel: 'PREFERRED (Calm & Precise)',
    preferredQuote: '"✓ Platform scaffold initialized in 42ms. 3 autonomous loops ready."',
  },
  {
    context: 'Error & Failure States',
    caption: 'Exception logs & diagnostics',
    avoidLabel: 'AVOID (Vague & Apologetic)',
    avoidQuote: '"Oopsie! Something went wrong on our end :("',
    preferredLabel: 'PREFERRED (Actionable Diagnostic)',
    preferredQuote: '"Error: Cluster mesh unreachable on port 8443. Check TLS cert expiration."',
  },
  {
    context: 'Release Notes & PRs',
    caption: 'Change summaries & updates',
    avoidLabel: 'AVOID (Buzzword Inflation)',
    avoidQuote: '"We leverage revolutionary paradigm shifts in hyper-scale synergistic agent automation."',
    preferredLabel: 'PREFERRED (Substance & Clarity)',
    preferredQuote: '"Broadsage hardens upstream agentic AI models into deterministic, reproducible CI/CD pipelines."',
  },
];

const RULE_CARD = 'p-3 rounded-lg bg-surface border border-border text-xs';
const RULE_TITLE = 'font-bold text-foreground block';
const RULE_BODY = 'text-[11px] text-muted-foreground';

export default function VoiceToneGuide() {
  return (
<section id="voice" className="space-y-5 scroll-mt-24">
  <SectionHeader
    title="Voice & Tone Guidelines"
    subtitle="How Broadsage communicates across developer documentation, CLI tooling, PRs, and release notes"
    badge="Communication Standards"
  />

  {/* Core Voice Persona Banner */}
  <div className="panel-sheen-brand p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
    <div className="space-y-1.5 max-w-3xl">
      <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono font-bold tracking-wider uppercase">
        <Compass className="w-3.5 h-3.5 text-brand" />
        Core Persona &amp; Guiding Standard
      </div>
      <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
        “Speak like a calm principal platform engineer: authoritative, direct, open-source first, and free of corporate hype.”
      </h3>
      <p className="text-xs text-muted-foreground leading-relaxed">
        Broadsage treats developers as peers. We respect cognitive load, lead with technical truth, and provide calm guidance in both documentation and runtime errors.
      </p>
    </div>
    <div className="flex-shrink-0 px-3.5 py-2 rounded-lg bg-card border border-border-strong text-center shadow-xs">
      <span className="text-[9px] font-mono uppercase text-subtle-foreground block">Philosophy</span>
      <span className="text-xs font-bold text-foreground">Zero Fluff • Code First</span>
    </div>
  </div>

  {/* 4 Pillars of Broadsage Voice (Uniform Calm Monochrome Chrome) */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
    {pillars.map(({ Icon, title, body }) => (
      <div key={title} className="panel p-3.5 sm:p-4 hover:border-border-strong transition-all space-y-2">
        <div className="w-8 h-8 rounded-lg bg-brand-subtle border border-brand-border flex items-center justify-center text-brand">
          <Icon className="w-4 h-4" />
        </div>
        <h4 className="text-xs sm:text-sm font-bold text-foreground">{title}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
      </div>
    ))}
  </div>

  {/* Developer Communication Matrix: DO vs DON'T */}
  <div className="panel overflow-hidden">
    <div className="p-3 sm:p-3.5 bg-surface border-b border-border flex items-center justify-between">
      <h4 className="text-xs sm:text-sm font-bold text-foreground">Developer Communication Matrix</h4>
      <span className="text-[11px] font-mono text-subtle-foreground">Contextual Examples</span>
    </div>

    <div className="divide-y divide-border">
      {voiceExamples.map((row) => (
        <div key={row.context} className="p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
          <div className="md:col-span-3">
            <span className="text-xs font-mono font-bold text-foreground block">{row.context}</span>
            <span className="text-[10px] text-subtle-foreground">{row.caption}</span>
          </div>
          <div className="md:col-span-4 p-2.5 rounded-lg bg-destructive/10 border border-destructive/30 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-destructive text-[10px]">
              <X className="w-3 h-3" /> {row.avoidLabel}
            </div>
            <p className="block font-mono text-[10px] text-destructive leading-relaxed">
              {row.avoidQuote}
            </p>
          </div>
          <div className="md:col-span-5 p-2.5 rounded-lg bg-success/15 border border-success/35 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-success-foreground text-[10px]">
              <Check className="w-3 h-3" /> {row.preferredLabel}
            </div>
            <p className="block font-mono text-[10px] text-success-foreground leading-relaxed">
              {row.preferredQuote}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
  {/* Writing & Naming Quick-Rules */}
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
    <div className={RULE_CARD}>
      <span className={RULE_TITLE}>Sentence Case for UI &amp; Docs</span>
      <span className={RULE_BODY}>Use sentence case for buttons, labels, and documentation subheadings.</span>
    </div>
    <div className={RULE_CARD}>
      <span className={RULE_TITLE}>Title Case for “Broadsage”</span>
      <span className={RULE_BODY}>Always write Broadsage as one word—never Broad Sage or BroadSage.</span>
    </div>
    <div className={RULE_CARD}>
      <span className={RULE_TITLE}>No Exclamation Marks in CLI</span>
      <span className={RULE_BODY}>Keep terminal output and error logs calm, factual, and punctuation-minimal.</span>
    </div>
  </div>
</section>
  );
}
