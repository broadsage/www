import React from 'react';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';
import { Download, Sparkles, Code2 } from 'lucide-react';
import { BRAND_ARCHIVE_HREF, BRAND_ARCHIVE_FILENAME, BRAND_ARCHIVE_SIZE } from '@/config/brand';

export default function Hero() {
  return (
<section className="panel-sheen p-5 sm:p-7 lg:p-8 relative overflow-hidden">
  {/* Top Crimson Specular Accent Line */}
  <div className="absolute top-0 inset-x-0 h-[2px] rose-border-shimmer opacity-90 pointer-events-none" />
  {/* Ambient Depth Glow */}
  <div className="absolute -top-36 -right-24 w-96 h-96 bg-background/80 rounded-full blur-3xl pointer-events-none" />
  <div className="absolute -bottom-32 -left-24 w-80 h-80 bg-primary/12 rounded-full blur-3xl pointer-events-none" />

  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
    {/* Left Column: Hero Copy & Actions */}
    <div className="lg:col-span-8 space-y-4 sm:space-y-5">
      <div className="flex items-center gap-2 flex-wrap">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border-strong text-xs font-semibold text-secondary-foreground shadow-xs">
          <span className="w-2 h-2 rounded-full bg-primary" />
          Official Brand Standards • Enterprise Open Source
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/90 border border-border-strong text-xs font-mono text-muted-foreground shadow-xs">
          <span className="text-subtle-foreground">Name:</span>
          <span className="text-foreground font-bold">Broadsage</span>
          <span className="text-[10px] text-subtle-foreground">(one word, title case)</span>
        </div>
      </div>

      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-[1.85rem] xl:text-[2.15rem] 2xl:text-4xl font-extrabold text-foreground tracking-tight leading-tight whitespace-normal lg:whitespace-nowrap">
        Brand Identity &amp; System Guidelines
      </h1>

      <p className="text-base sm:text-xl font-semibold text-brand leading-snug">
        “Broad Vision, Sage Guidance — Open to Everyone”
      </p>

      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
        The definitive design manual and master brand standards for Broadsage. Broadsage is an enterprise open-source software company delivering production applications, managed cloud platforms, and agentic engineering tools under a singular, cohesive identity.
      </p>

      {/* Primary Rose-Crimson Action + Neutral Secondary Links */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <a
          href={BRAND_ARCHIVE_HREF}
          download={BRAND_ARCHIVE_FILENAME}
          className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5"
        >
          <Download className="w-4 h-4" />
          <span>Download Brand Kit (ZIP)</span>
          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-overlay/40 text-primary-foreground">{BRAND_ARCHIVE_SIZE}</span>
        </a>

        <a
          href="#emblems"
          className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-card hover:bg-secondary text-foreground font-semibold text-sm border border-border-strong transition-all"
        >
          <Sparkles className="w-4 h-4 text-muted-foreground" />
          <span>Vector Marks</span>
        </a>

        <a
          href="#colors"
          className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-card hover:bg-secondary text-foreground font-semibold text-sm border border-border-strong transition-all"
        >
          <Code2 className="w-4 h-4 text-muted-foreground" />
          <span>Code Tokens</span>
        </a>
      </div>
    </div>

    {/* Right Column: Transparent Master Brand Mark Showcase */}
    <div className="lg:col-span-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-xs sm:max-w-sm p-4 sm:p-6 light rounded-2xl checker border border-border shadow-2xl relative group flex flex-col items-center justify-center text-center">
        <div className="w-40 h-40 sm:w-48 sm:h-48 mx-auto flex items-center justify-center drop-shadow-xl drop-shadow-primary/20 group-hover:scale-105 transition-transform duration-500">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
        <div className="text-center mt-3 w-full">
          <span className="text-xs font-mono font-bold text-foreground block">
            Broadsage Folded “b” — Master Mark
          </span>
          <span className="text-[11px] text-subtle-foreground block mt-0.5">Transparent Vector SVG (200×200)</span>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}
