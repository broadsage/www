import React from 'react';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';
import SectionHeader from '@/components/ui/SectionHeader';

const MEASURE_LABEL =
  'rounded bg-card border border-border-strong text-[9px] font-mono font-bold text-foreground shadow-xs';
const EMPHASIS = 'text-foreground';

const thresholds = [
  { label: 'Digital Minimum (Emblem)', value: '32px × 32px', note: 'Favicon, browser tabs, app tray' },
  { label: 'Digital Minimum (Wordmark)', value: '140px × 32px', note: 'Mobile nav headers, footers' },
  { label: 'Print Minimum (Emblem)', value: '12mm × 12mm', note: 'Conference badges, stickers' },
  { label: 'Print Minimum (Wordmark)', value: '35mm Width', note: 'Stationery, apparel, swag' },
];

export default function ClearspaceGuide() {
  return (
<section id="clearspace" className="space-y-5 scroll-mt-24">
  <SectionHeader
    title="Clearspace & Minimum Dimensions"
    subtitle="Mathematical exclusion zone and minimum rendering thresholds"
    badge="Precision Layout"
  />

  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
    {/* Left: Responsive Clearspace Diagram */}
    <div className="lg:col-span-6 panel p-5 sm:p-6 flex items-center justify-center">
      <div className="relative p-5 sm:p-6 border-2 border-dashed border-primary/60 rounded-2xl bg-primary/[0.03] flex items-center justify-center">
        <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 ${MEASURE_LABEL} whitespace-nowrap`}>
          X = 0.25 H
        </div>

        <div className={`absolute -bottom-3 left-1/2 -translate-x-1/2 px-2 py-0.5 ${MEASURE_LABEL} whitespace-nowrap`}>
          X = 0.25 H
        </div>

        <div className={`absolute top-1/2 -left-3 -translate-y-1/2 px-1.5 py-0.5 ${MEASURE_LABEL}`}>
          X
        </div>

        <div className={`absolute top-1/2 -right-3 -translate-y-1/2 px-1.5 py-0.5 ${MEASURE_LABEL}`}>
          X
        </div>

        <div className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-lg">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
    </div>

    {/* Right: Technical Clearspace Rule Copy & Thresholds */}
    <div className="lg:col-span-6 panel p-4 sm:p-5 space-y-4 flex flex-col justify-between">
      <div>
        <h3 className="text-base sm:text-lg font-bold text-foreground">The "X" Clearspace &amp; Lockup Rule</h3>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 leading-relaxed">
          For the standalone square emblem, maintain an exclusion zone of <strong className={EMPHASIS}>X = 0.25 H</strong> on all sides. For the horizontal wordmark lockup, maintain outer clearspace equal to the <strong className={EMPHASIS}>wordmark cap-height</strong> and treat the optical centerline alignment between the Rose Crimson <code className={EMPHASIS}>"b"</code> mark and <code className={EMPHASIS}>Broadsage</code> wordmark as an indivisible unit.
        </p>
      </div>

      <div className="space-y-2.5 pt-3 border-t border-border">
        <h4 className="text-xs font-bold uppercase tracking-wider text-subtle-foreground">
          Minimum Rendering Thresholds
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {thresholds.map((item) => (
            <div key={item.label} className="p-2.5 rounded-lg bg-surface border border-border space-y-0.5 shadow-2xs">
              <span className="text-muted-foreground font-semibold block text-[10px]">{item.label}</span>
              <span className="font-mono text-foreground text-xs font-bold">{item.value}</span>
              <span className="text-[10px] text-subtle-foreground block">{item.note}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>

  {/* Co-Branding & Partner Lockup Rule */}
  <div className="panel p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
    <div className="space-y-1 max-w-xl">
      <h3 className="text-sm font-bold text-foreground">Co-Branding &amp; Partner Lockups</h3>
      <p className="text-xs text-muted-foreground leading-relaxed">
        When pairing <strong className={EMPHASIS}>Broadsage</strong> with an event or partner logo, separate both marks with a <strong className={EMPHASIS}>1px vertical divider</strong>, maintain <strong className={EMPHASIS}>2× cap-height</strong> spacing on each side, and match optical height. Never merge marks into a single combined logo.
      </p>
    </div>
    <div className="flex items-center gap-4 px-5 py-3 rounded-xl bg-surface border border-border flex-shrink-0">
      <BroadsageEmblem variant="horizontal-auto" cropped size={112} className="w-[112px] h-[25px]" />
      <span className="w-px h-6 bg-border-strong" aria-hidden="true" />
      <span className="text-xs font-mono font-bold text-muted-foreground tracking-wider uppercase">Partner Logo</span>
    </div>
  </div>
</section>
  );
}
