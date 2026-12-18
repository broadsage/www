import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Button } from '@broadsage/ui/button';
import SectionHeader from '@/components/ui/SectionHeader';

export default function TypographySpecimens() {
  return (
    <section id="typography" className="space-y-6 scroll-mt-24">
      <SectionHeader
        title="Typography Hierarchy & Specimen"
        subtitle="Engineered for high readability across IDEs, documentation, and executive keynotes"
        badge="02 | Type System"
      />

      {/* Open-Canvas DM Sans & DM Mono Weight Showcase */}
      <div className="space-y-6 pt-2">
        <div className="space-y-2.5">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">DM Sans</strong> is the primary font choice for all Broadsage materials.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-lg sm:text-xl text-foreground">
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

        <div className="space-y-2.5 pt-5 border-t border-border">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">DM Mono</strong> is the monospaced font of choice for code, tokens, and technical visuals.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-lg sm:text-xl font-mono text-foreground">
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-light">DM Mono Light</span>
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-normal">DM Mono Regular</span>
            <span className="text-[#E11D48] font-bold">/</span>
            <span className="font-medium">DM Mono Medium</span>
            <span className="text-[#E11D48] font-bold">/</span>
          </div>
        </div>

        <div className="pt-2">
          <Button asChild>
            <a
              href="https://brandfetch.com/broadsage.com?view=library&library=default&collection=fonts"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Download Fonts</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
