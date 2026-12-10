import React from 'react';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';
import SectionHeader from '@broadsage/ui/section-header';

const fontStacks = [
  {
    title: 'Display & UI Stack (Enterprise Geometric Sans)',
    tag: 'OFL Open Source',
    stack: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  {
    title: 'Developer Code & Terminal Stack (Precision Mono)',
    tag: 'Fixed Width',
    stack: '"JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
  },
];

const specimens = [
  {
    role: 'Master Wordmark',
    weight: 'Momo Trust Display (Outlined Vector)',
    application: 'Corporate brandmark, header navigation, README title',
    previewType: 'wordmark',
  },
  {
    role: 'Display & Section Headings (H1/H2)',
    weight: 'Bold to ExtraBold (700-800)',
    application: 'Landing declarations, feature headings, slide decks',
    previewText: 'Build. Ship. Scale.',
    previewClass: 'font-display text-lg sm:text-xl font-bold dark:text-white text-[#151515] tracking-tight',
  },
  {
    role: 'Body Copy & Documentation',
    weight: 'Regular to Medium (400-500)',
    application: 'Architectural whitepapers, guides, articles, release notes',
    previewText:
      'Aa Bb Cc Dd Ee Ff Gg 0123456789 — Engineered for calm, high-contrast legibility across documentation and product UI.',
    previewClass: 'text-xs sm:text-sm dark:text-zinc-300 text-zinc-700 leading-relaxed',
  },
  {
    role: 'CLI, Code & Configuration',
    weight: 'Medium (500)',
    application: 'Terminal output, design token configs, YAML schemas',
    previewType: 'code',
    previewText: 'broadsage init --template enterprise',
  },
];

export default function TypographySpecimens() {
  return (
<section id="typography" className="space-y-5 scroll-mt-24">
  <SectionHeader
    title="Typography Hierarchy & Specimen"
    subtitle="Engineered for high readability across IDEs, documentation, and executive keynotes"
    badge="Type System"
  />

  {/* Font Stack Definitions Bar */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
    {fontStacks.map((item) => (
      <div key={item.title} className="p-3 sm:p-3.5 rounded-lg dark:bg-[#18181B] bg-white border dark:border-zinc-800 border-zinc-200 space-y-1 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold dark:text-zinc-200 text-[#151515] uppercase tracking-wider block">
            {item.title}
          </span>
          <span className="text-[10px] font-mono text-zinc-500">{item.tag}</span>
        </div>
        <code className="text-xs font-mono dark:text-zinc-400 text-zinc-600 block break-all">
          {item.stack}
        </code>
      </div>
    ))}
  </div>

  {/* Compact Hierarchy Specimen Table */}
  <div className="glass-panel rounded-xl border dark:border-zinc-800 border-zinc-200 overflow-hidden divide-y dark:divide-zinc-800 divide-zinc-200">
    {specimens.map((item) => (
      <div key={item.role} className="p-3 sm:p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 dark:hover:bg-zinc-900/60 hover:bg-zinc-50 transition-colors">
        <div className="w-full md:w-1/3 space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold dark:text-white text-[#151515] text-xs sm:text-sm">{item.role}</span>
            <span className="text-zinc-500">•</span>
            <span className="text-[11px] font-mono text-zinc-400">{item.weight}</span>
          </div>
          <p className="text-[11px] text-zinc-500">
            {item.application}
          </p>
        </div>

        <div className="w-full md:w-2/3 p-2.5 sm:p-3 rounded-lg dark:bg-[#151515] bg-[#FAFAFA] border dark:border-zinc-800 border-zinc-200 flex items-center min-h-[44px] overflow-x-auto">
          {item.previewType === 'wordmark' ? (
            <BroadsageEmblem variant="horizontal-auto" cropped size={150} className="w-[150px] h-[33px]" />
          ) : item.previewType === 'code' ? (
            <div className="flex items-center gap-2 font-mono text-xs dark:text-zinc-200 text-[#151515]">
              <span className="text-[#E11D48] font-bold select-none">$</span>
              <span>{item.previewText}</span>
            </div>
          ) : (
            <div className={item.previewClass}>
              {item.previewText}
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
</section>
  );
}
