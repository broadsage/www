import React from 'react';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';
import { Download, Sparkles, Code2 } from 'lucide-react';
import { BRAND_ARCHIVE_HREF, BRAND_ARCHIVE_FILENAME, BRAND_ARCHIVE_SIZE } from '@/config/brand';

export default function Hero() {
  return (
<section className="glass-panel theme-card-gradient p-5 sm:p-7 lg:p-8 rounded-2xl border dark:border-zinc-700/80 border-zinc-200 shadow-2xl relative overflow-hidden">
  {/* Top Crimson Specular Accent Line */}
  <div className="absolute top-0 inset-x-0 h-[2px] rose-border-shimmer opacity-90 pointer-events-none" />
  {/* Ambient Depth Glow */}
  <div className="absolute -top-36 -right-24 w-96 h-96 bg-[#19122F]/80 dark:opacity-100 opacity-0 rounded-full blur-3xl pointer-events-none" />
  <div className="absolute -bottom-32 -left-24 w-80 h-80 bg-[#E11D48]/12 rounded-full blur-3xl pointer-events-none" />

  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
    {/* Left Column: Hero Copy & Actions */}
    <div className="lg:col-span-8 space-y-4 sm:space-y-5">
      <div className="flex items-center gap-2 flex-wrap">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-zinc-900 bg-zinc-100 border dark:border-zinc-800 border-zinc-300 text-xs font-semibold dark:text-zinc-200 text-zinc-800 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#E11D48]" />
          Official Brand Standards • Enterprise Open Source
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full dark:bg-[#151515]/90 bg-white border dark:border-zinc-800 border-zinc-300 text-xs font-mono dark:text-zinc-300 text-zinc-700 shadow-xs">
          <span className="text-zinc-500">Name:</span>
          <span className="dark:text-white text-[#151515] font-bold">Broadsage</span>
          <span className="text-[10px] text-zinc-500">(one word, title case)</span>
        </div>
      </div>

      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-[1.85rem] xl:text-[2.15rem] 2xl:text-4xl font-extrabold dark:text-white text-[#151515] tracking-tight leading-tight whitespace-normal lg:whitespace-nowrap">
        Brand Identity &amp; System Guidelines
      </h1>

      <p className="text-base sm:text-xl font-semibold text-[#E11D48] dark:text-rose-400 leading-snug">
        “Broad Vision, Sage Guidance — Open to Everyone”
      </p>

      <p className="text-sm sm:text-base dark:text-zinc-300 text-zinc-700 leading-relaxed max-w-2xl">
        The definitive design manual and master brand standards for Broadsage. Broadsage is an enterprise open-source software company delivering production applications, managed cloud platforms, and agentic engineering tools under a singular, cohesive identity.
      </p>

      {/* Primary Rose-Crimson Action + Neutral Secondary Links */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <a
          href={BRAND_ARCHIVE_HREF}
          download={BRAND_ARCHIVE_FILENAME}
          className="preserve-white flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-sm shadow-lg shadow-rose-950/30 transition-all hover:-translate-y-0.5"
        >
          <Download className="w-4 h-4" />
          <span>Download Brand Kit (ZIP)</span>
          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-black/25 text-white">{BRAND_ARCHIVE_SIZE}</span>
        </a>

        <a
          href="#emblems"
          className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl dark:bg-zinc-900 bg-white hover:bg-zinc-100 dark:hover:bg-zinc-800 dark:text-zinc-200 text-[#151515] font-semibold text-sm border dark:border-zinc-800 border-zinc-300 transition-all"
        >
          <Sparkles className="w-4 h-4 dark:text-zinc-400 text-zinc-600" />
          <span>Vector Marks</span>
        </a>

        <a
          href="#colors"
          className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl dark:bg-zinc-900 bg-white hover:bg-zinc-100 dark:hover:bg-zinc-800 dark:text-zinc-200 text-[#151515] font-semibold text-sm border dark:border-zinc-800 border-zinc-300 transition-all"
        >
          <Code2 className="w-4 h-4 dark:text-zinc-400 text-zinc-600" />
          <span>Code Tokens</span>
        </a>
      </div>
    </div>

    {/* Right Column: Transparent Master Brand Mark Showcase */}
    <div className="lg:col-span-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-xs sm:max-w-sm p-4 sm:p-6 rounded-2xl dark:bg-checker-dark bg-checker-light border dark:border-zinc-800 border-zinc-200 shadow-2xl relative group flex flex-col items-center justify-center text-center">
        <div className="w-40 h-40 sm:w-48 sm:h-48 mx-auto flex items-center justify-center drop-shadow-[0_18px_30px_rgba(225,29,72,0.18)] group-hover:scale-105 transition-transform duration-500">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
        <div className="text-center mt-3 w-full">
          <span className="text-xs font-mono font-bold text-[#151515] block">
            Broadsage Folded “b” — Master Mark
          </span>
          <span className="text-[11px] text-zinc-500 block mt-0.5">Transparent Vector SVG (200×200)</span>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}
