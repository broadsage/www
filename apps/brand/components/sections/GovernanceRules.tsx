import React from 'react';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';
import SectionHeader from '@broadsage/ui/section-header';
import { Check, X } from 'lucide-react';

export default function GovernanceRules() {
  return (
<section id="governance" className="space-y-5 scroll-mt-24">
  <SectionHeader
    title="Brand Governance: Strict Do's & Don'ts"
    subtitle="Preserve visual integrity across all digital, print, and community applications"
    badge="Brand Governance"
  />

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {/* Pair 1: Proportions */}
    <div className="glass-panel overflow-hidden rounded-xl border-t-4 border-t-emerald-500 dark:border-zinc-800 border-zinc-200 flex flex-col justify-between">
      <div className="h-36 sm:h-40 bg-[#151515] flex items-center justify-center relative p-3 preserve-dark">
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/35 text-[10px] font-bold uppercase tracking-wider">
          <Check className="w-3 h-3" /> DO
        </span>
        <div className="w-20 h-20 sm:w-24 sm:h-24">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
      <div className="p-3.5 sm:p-4 space-y-1 dark:bg-[#18181B] bg-white border-t dark:border-zinc-800 border-zinc-200">
        <h4 className="text-sm font-bold dark:text-white text-[#151515]">Use Official SVGs Without Modification</h4>
        <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
          Always render the emblem using original vector assets with locked proportional scaling and verified geometry.
        </p>
      </div>
    </div>

    <div className="glass-panel overflow-hidden rounded-xl border-t-4 border-t-red-500 dark:border-zinc-800 border-zinc-200 flex flex-col justify-between">
      <div className="h-36 sm:h-40 bg-[#151515] flex items-center justify-center relative p-3 preserve-dark">
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-red-500/15 text-red-400 border border-red-500/35 text-[10px] font-bold uppercase tracking-wider">
          <X className="w-3 h-3" /> DON'T
        </span>
        <div className="w-32 h-14 transform scale-y-50">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
      <div className="p-3.5 sm:p-4 space-y-1 dark:bg-[#18181B] bg-white border-t dark:border-zinc-800 border-zinc-200">
        <h4 className="text-sm font-bold dark:text-white text-[#151515]">Never Stretch or Distort Aspect Ratio</h4>
        <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
          Do not skew, squash, or non-uniformly stretch the emblem. Scale with locked 1:1 aspect ratio at all times.
        </p>
      </div>
    </div>

    {/* Pair 2: Wordmark & Typography */}
    <div className="glass-panel overflow-hidden rounded-xl border-t-4 border-t-emerald-500 dark:border-zinc-800 border-zinc-200 flex flex-col justify-between">
      <div className="h-36 sm:h-40 bg-[#151515] flex items-center justify-center relative p-3 preserve-dark">
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/35 text-[10px] font-bold uppercase tracking-wider">
          <Check className="w-3 h-3" /> DO
        </span>
        <BroadsageEmblem variant="horizontal" cropped size={172} className="w-[172px] h-[38px]" />
      </div>
      <div className="p-3.5 sm:p-4 space-y-1 dark:bg-[#18181B] bg-white border-t dark:border-zinc-800 border-zinc-200">
        <h4 className="text-sm font-bold dark:text-white text-[#151515]">Use Crisp Title-Case Master Lockups</h4>
        <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
          Render <code className="dark:text-white text-[#151515]">Broadsage</code> in Pure White (#FFFFFF) on Obsidian Charcoal or Nocturne grounds, and in #151515 on white surfaces.
        </p>
      </div>
    </div>

    <div className="glass-panel overflow-hidden rounded-xl border-t-4 border-t-red-500 dark:border-zinc-800 border-zinc-200 flex flex-col justify-between">
      <div className="h-36 sm:h-40 bg-[#151515] flex items-center justify-center relative p-3 preserve-dark">
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-red-500/15 text-red-400 border border-red-500/35 text-[10px] font-bold uppercase tracking-wider">
          <X className="w-3 h-3" /> DON'T
        </span>
        <div className="w-20 h-20 sm:w-24 sm:h-24 filter hue-rotate-180 saturate-150">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
      <div className="p-3.5 sm:p-4 space-y-1 dark:bg-[#18181B] bg-white border-t dark:border-zinc-800 border-zinc-200">
        <h4 className="text-sm font-bold dark:text-white text-[#151515]">Never Recolor with Unapproved Tints</h4>
        <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
          Do not recolor the mark with teal, neon green, orange gradients, or arbitrary CSS filters. Only approved brand tokens are authorized.
        </p>
      </div>
    </div>

    {/* Pair 3: Background Contrast */}
    <div className="glass-panel overflow-hidden rounded-xl border-t-4 border-t-emerald-500 dark:border-zinc-800 border-zinc-200 flex flex-col justify-between">
      <div className="h-36 sm:h-40 bg-[#151515] flex items-center justify-center relative p-3 gap-2.5 flex-wrap preserve-dark">
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/35 text-[10px] font-bold uppercase tracking-wider">
          <Check className="w-3 h-3" /> DO
        </span>
        <span className="px-3 py-1.5 rounded-lg bg-[#19122F] border border-zinc-700 text-xs text-white font-semibold">
          Nocturne (#19122F)
        </span>
        <span className="px-3 py-1.5 rounded-lg bg-[#18181B] border border-zinc-700 text-xs text-zinc-200 font-semibold">
          Charcoal (#151515)
        </span>
        <span className="px-3 py-1.5 rounded-lg bg-white text-[#151515] font-bold text-xs">
          White (#FFFFFF)
        </span>
      </div>
      <div className="p-3.5 sm:p-4 space-y-1 dark:bg-[#18181B] bg-white border-t dark:border-zinc-800 border-zinc-200">
        <h4 className="text-sm font-bold dark:text-white text-[#151515]">Ensure High Background Contrast</h4>
        <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
          Place Rose Crimson (#E11D48) marks only on Deep Nocturne (#19122F), Obsidian Charcoal (#151515), or Pure White (#FFFFFF) for WCAG compliance.
        </p>
      </div>
    </div>

    <div className="glass-panel overflow-hidden rounded-xl border-t-4 border-t-red-500 dark:border-zinc-800 border-zinc-200 flex flex-col justify-between">
      <div className="h-36 sm:h-40 bg-gradient-to-r from-rose-700 via-pink-800 to-red-800 flex items-center justify-center relative p-3 preserve-dark">
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#151515]/90 text-red-400 border border-white/10 text-[10px] font-bold uppercase tracking-wider">
          <X className="w-3 h-3" /> DON'T
        </span>
        <div className="w-16 h-16 sm:w-20 sm:h-20 opacity-65">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
      <div className="p-3.5 sm:p-4 space-y-1 dark:bg-[#18181B] bg-white border-t dark:border-zinc-800 border-zinc-200">
        <h4 className="text-sm font-bold dark:text-white text-[#151515]">Never Place on Busy or Clashing Surfaces</h4>
        <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
          Never superimpose the mark over cluttered photography, competing red/pink gradients, or low-contrast textures.
        </p>
      </div>
    </div>

    {/* Pair 4: Solid Accent Grounds */}
    <div className="glass-panel overflow-hidden rounded-xl border-t-4 border-t-emerald-500 dark:border-zinc-800 border-zinc-200 flex flex-col justify-between">
      <div className="h-36 sm:h-40 bg-[#E11D48] flex items-center justify-center relative p-3 preserve-dark">
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#151515]/90 text-emerald-400 border border-white/10 text-[10px] font-bold uppercase tracking-wider shadow">
          <Check className="w-3 h-3" /> DO
        </span>
        <div className="px-4 py-2 rounded-xl bg-white text-[#151515] flex items-center gap-2 shadow-xl border border-zinc-200">
          <BroadsageEmblem variant="horizontal-light" cropped size={115} className="w-[115px] h-[25px]" />
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-100 text-[#151515] font-bold border border-zinc-200">CONTAINED</span>
        </div>
      </div>
      <div className="p-3.5 sm:p-4 space-y-1 dark:bg-[#18181B] bg-white border-t dark:border-zinc-800 border-zinc-200">
        <h4 className="text-sm font-bold dark:text-white text-[#151515]">Use Monochrome White or Contained Badges on Crimson</h4>
        <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
          On solid Rose Crimson (#E11D48) surfaces, render the lockup inside a Pure White badge or use Monochrome White (#FFFFFF).
        </p>
      </div>
    </div>

    <div className="glass-panel overflow-hidden rounded-xl border-t-4 border-t-red-500 dark:border-zinc-800 border-zinc-200 flex flex-col justify-between">
      <div className="h-36 sm:h-40 bg-[#E11D48] flex items-center justify-center relative p-3 preserve-dark">
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#151515]/90 text-red-400 border border-white/10 text-[10px] font-bold uppercase tracking-wider shadow">
          <X className="w-3 h-3" /> DON'T
        </span>
        <div className="px-4 py-2 rounded-xl bg-rose-500/40 border border-rose-300/40 flex items-center gap-2">
          <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-rose-200/70">Broadsage</span>
          <span className="text-[9px] font-mono text-white bg-rose-900/80 px-1.5 py-0.5 rounded font-bold">ZERO CONTRAST</span>
        </div>
      </div>
      <div className="p-3.5 sm:p-4 space-y-1 dark:bg-[#18181B] bg-white border-t dark:border-zinc-800 border-zinc-200">
        <h4 className="text-sm font-bold dark:text-white text-[#151515]">Never Use Crimson Mark on Crimson Ground</h4>
        <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
          Never place the standard Rose Crimson (#E11D48) folded “b” mark directly on solid crimson backgrounds without white or dark separation.
        </p>
      </div>
    </div>
  </div>

  {/* Trademark, Forks & Attribution Policy */}
  <div className="glass-panel rounded-xl border dark:border-zinc-800 border-zinc-200 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
    <div className="space-y-1.5">
      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E11D48] dark:text-rose-400 block">
        Trademark &amp; Forking Policy
      </span>
      <h4 className="text-sm font-bold dark:text-white text-[#151515]">
        Forks &amp; Derivatives
      </h4>
      <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
        While Broadsage’s underlying software is open source, downstream builds, forks, or third-party hosted derivatives may not use the <strong className="dark:text-zinc-200 text-zinc-800">Broadsage</strong> name or <strong className="dark:text-zinc-200 text-zinc-800">Rose Crimson “b”</strong> mark without a commercial agreement. Factual references (e.g., <em>“forked from Broadsage”</em>) are permitted when they do not imply official endorsement.
      </p>
    </div>

    <div className="space-y-1.5">
      <span className="text-[10px] font-mono font-bold uppercase tracking-wider dark:text-zinc-400 text-zinc-500 block">
        Ecosystem Attribution
      </span>
      <h4 className="text-sm font-bold dark:text-white text-[#151515]">
        Approved “Powered By” Wording
      </h4>
      <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
        Community members and vendors building on Broadsage’s open-source stack should use plain text or a neutral monochrome badge with approved phrasing—reserving the Rose Crimson “b” mark for official Broadsage distributions:
      </p>
      <div className="flex flex-wrap gap-2 pt-1">
        <code className="text-[11px] font-mono px-2.5 py-1 rounded-md dark:bg-zinc-900 bg-zinc-100 dark:text-zinc-200 text-[#151515] border dark:border-zinc-800 border-zinc-300">
          Built with Broadsage Engineering
        </code>
        <code className="text-[11px] font-mono px-2.5 py-1 rounded-md dark:bg-zinc-900 bg-zinc-100 dark:text-zinc-200 text-[#151515] border dark:border-zinc-800 border-zinc-300">
          Powered by Broadsage
        </code>
      </div>
    </div>
  </div>
</section>
  );
}
