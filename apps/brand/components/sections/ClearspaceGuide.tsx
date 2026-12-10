import React from 'react';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';
import SectionHeader from '@broadsage/ui/section-header';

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
    <div className="lg:col-span-6 glass-panel p-5 sm:p-6 rounded-xl border dark:border-zinc-800 border-zinc-200 flex items-center justify-center dark:bg-[#151515] bg-white shadow-md">
      <div className="relative p-5 sm:p-6 border-2 border-dashed border-[#E11D48]/60 rounded-2xl bg-[#E11D48]/[0.03] flex items-center justify-center">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded dark:bg-zinc-900 bg-white border dark:border-zinc-700 border-zinc-300 text-[9px] font-mono font-bold dark:text-zinc-200 text-[#151515] whitespace-nowrap shadow-xs">
          X = 0.25 H
        </div>

        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded dark:bg-zinc-900 bg-white border dark:border-zinc-700 border-zinc-300 text-[9px] font-mono font-bold dark:text-zinc-200 text-[#151515] whitespace-nowrap shadow-xs">
          X = 0.25 H
        </div>

        <div className="absolute top-1/2 -left-3 -translate-y-1/2 px-1.5 py-0.5 rounded dark:bg-zinc-900 bg-white border dark:border-zinc-700 border-zinc-300 text-[9px] font-mono font-bold dark:text-zinc-200 text-[#151515] shadow-xs">
          X
        </div>

        <div className="absolute top-1/2 -right-3 -translate-y-1/2 px-1.5 py-0.5 rounded dark:bg-zinc-900 bg-white border dark:border-zinc-700 border-zinc-300 text-[9px] font-mono font-bold dark:text-zinc-200 text-[#151515] shadow-xs">
          X
        </div>

        <div className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-lg">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
    </div>

    {/* Right: Technical Clearspace Rule Copy & Thresholds */}
    <div className="lg:col-span-6 glass-panel p-4 sm:p-5 rounded-xl border dark:border-zinc-800 border-zinc-200 space-y-4 flex flex-col justify-between">
      <div>
        <h3 className="text-base sm:text-lg font-bold dark:text-white text-[#151515]">The "X" Clearspace &amp; Lockup Rule</h3>
        <p className="text-xs sm:text-sm dark:text-zinc-300 text-zinc-700 mt-1.5 leading-relaxed">
          For the standalone square emblem, maintain an exclusion zone of <strong className="dark:text-white text-[#151515]">X = 0.25 H</strong> on all sides. For the horizontal wordmark lockup, maintain outer clearspace equal to the <strong className="dark:text-white text-[#151515]">wordmark cap-height</strong> and treat the optical centerline alignment between the Rose Crimson <code className="dark:text-white text-[#151515]">"b"</code> mark and <code className="dark:text-white text-[#151515]">Broadsage</code> wordmark as an indivisible unit.
        </p>
      </div>

      <div className="space-y-2.5 pt-3 border-t dark:border-zinc-800 border-zinc-200">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Minimum Rendering Thresholds
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {thresholds.map((item) => (
            <div key={item.label} className="p-2.5 rounded-lg dark:bg-[#151515] bg-[#FAFAFA] border dark:border-zinc-800 border-zinc-200 space-y-0.5 shadow-2xs">
              <span className="dark:text-zinc-400 text-zinc-600 font-semibold block text-[10px]">{item.label}</span>
              <span className="font-mono dark:text-white text-[#151515] text-xs font-bold">{item.value}</span>
              <span className="text-[10px] text-zinc-500 block">{item.note}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>

  {/* Co-Branding & Partner Lockup Rule */}
  <div className="glass-panel p-4 sm:p-5 rounded-xl border dark:border-zinc-800 border-zinc-200 flex flex-col md:flex-row items-center justify-between gap-4">
    <div className="space-y-1 max-w-xl">
      <h3 className="text-sm font-bold dark:text-white text-[#151515]">Co-Branding &amp; Partner Lockups</h3>
      <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
        When pairing <strong className="dark:text-white text-[#151515]">Broadsage</strong> with an event or partner logo, separate both marks with a <strong className="dark:text-white text-[#151515]">1px vertical divider</strong>, maintain <strong className="dark:text-white text-[#151515]">2× cap-height</strong> spacing on each side, and match optical height. Never merge marks into a single combined logo.
      </p>
    </div>
    <div className="flex items-center gap-4 px-5 py-3 rounded-xl dark:bg-[#151515] bg-[#FAFAFA] border dark:border-zinc-800 border-zinc-200 flex-shrink-0">
      <BroadsageEmblem variant="horizontal-auto" cropped size={112} className="w-[112px] h-[25px]" />
      <span className="w-px h-6 dark:bg-zinc-700 bg-zinc-300" aria-hidden="true" />
      <span className="text-xs font-mono font-bold dark:text-zinc-400 text-zinc-600 tracking-wider uppercase">Partner Logo</span>
    </div>
  </div>
</section>
  );
}
