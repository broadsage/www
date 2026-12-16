import React from 'react';
import SectionHeader from '@/components/ui/SectionHeader';

export default function TypographySpecimens() {
  return (
    <section id="typography" className="space-y-5 scroll-mt-24">
      <SectionHeader
        title="Typography Hierarchy & Specimen"
        subtitle="Engineered for high readability across IDEs, documentation, and executive keynotes"
        badge="02 | Type System"
      />

      {/* DM Sans & DM Mono Weight Showcase */}
      <div className="p-5 sm:p-6 rounded-xl bg-card border border-border space-y-5 shadow-xs">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">DM Sans</strong> is the primary font choice for all Broadsage materials.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-base sm:text-lg text-foreground">
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-normal">DM Sans Regular</span>
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-medium">DM Sans Medium</span>
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-bold">DM Sans Bold</span>
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-black">DM Sans Black</span>
            <span className="text-[#E11D48] font-bold">/</span>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-border">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">DM Mono</strong> is the monospaced font of choice for code, tokens, and technical visuals.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-base sm:text-lg font-mono text-foreground">
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-light">DM Mono Light</span>
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-normal">DM Mono Regular</span>
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-medium">DM Mono Medium</span>
            <span className="text-[#E11D48] font-bold">/</span>
          </div>
        </div>

        <div className="pt-1">
          <a
            href="https://fonts.google.com/specimen/DM+Sans"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-[#E11D48] hover:bg-[#BE123C] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors"
          >
            Download Fonts
          </a>
        </div>
      </div>
    </section>
  );
}
