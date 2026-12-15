'use client';

import React from 'react';
import { FileText, Sparkles, Mail, Download } from 'lucide-react';
import { useClipboard } from '@broadsage/ui/use-clipboard';
import CopyLabel from '@/components/ui/CopyLabel';

const PITCH_TEXT =
  'Broadsage is an enterprise open-source software company delivering cloud-native applications, managed platforms, and developer tooling — Broad Vision, Sage Guidance, Open to Everyone.';

const BOILERPLATE_TEXT =
  'Broadsage is an enterprise open-source software company delivering production applications, managed cloud platforms, and agentic engineering tools. With core OSS projects licensed under Apache 2.0, Broadsage provides hardened application architectures, sovereign developer runtimes, and 24/7 operational support—empowering engineering teams with mission-critical stability and zero vendor lock-in.';

const PRESS_ASSETS = [
  { href: '/logos/vector/broadsage_logo_mark.svg', filename: 'broadsage_logo_mark.svg', label: 'Rose Mark (SVG)', title: 'Download Transparent Rose Crimson Mark (SVG)' },
  { href: '/logos/vector/broadsage_logo_horizontal.svg', filename: 'broadsage_logo_horizontal.svg', label: 'Wordmark Dark (SVG)', title: 'Download Transparent Horizontal Wordmark (SVG)' },
  { href: '/logos/vector/broadsage_logo_horizontal_light.svg', filename: 'broadsage_logo_horizontal_light.svg', label: 'Wordmark Light (SVG)', title: 'Download Transparent Light Horizontal Wordmark (SVG)' },
];

const cardClass =
  'panel-sheen p-4 sm:p-5 hover:border-border-strong transition-all flex flex-col justify-between space-y-3';
const badgeClass =
  'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground border border-border-strong text-[11px] font-mono font-bold uppercase tracking-wider';
const copyButtonClass =
  'w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-lg bg-brand-subtle hover:bg-primary/15 text-brand border border-brand-border font-semibold text-xs transition-all active:scale-95 shadow-xs';

export const PressBoilerplate: React.FC = () => {
  const { copiedKey, copy } = useClipboard({ timeoutMs: 2000 });

  return (
    <div className="space-y-3.5 sm:space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        {/* Card 1: 1-Sentence Pitch */}
        <div className={cardClass}>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className={badgeClass}>
                <Sparkles className="w-3 h-3 text-brand" /> Elevator Pitch
              </span>
              <span className="text-[10px] font-mono text-subtle-foreground">18 words</span>
            </div>
            <p className="text-xs sm:text-sm text-foreground leading-relaxed font-medium">
              "{PITCH_TEXT}"
            </p>
            <p className="text-[11px] text-muted-foreground">
              Ideal for event speaker bios, social headers, partner directory listings, and sponsor slides.
            </p>
          </div>

          <div className="pt-1">
            <button
              onClick={() => copy(PITCH_TEXT, 'pitch')}
              className={copyButtonClass}
            >
              <CopyLabel copied={copiedKey === 'pitch'} label="Copy Pitch" copiedLabel="Copied to Clipboard!" />
            </button>
          </div>
        </div>

        {/* Card 2: Standard Boilerplate */}
        <div className={cardClass}>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className={badgeClass}>
                <FileText className="w-3 h-3 text-brand" /> Official Press Boilerplate
              </span>
              <span className="text-[10px] font-mono text-subtle-foreground">43 words</span>
            </div>
            <p className="text-xs sm:text-sm text-foreground leading-relaxed">
              "{BOILERPLATE_TEXT}"
            </p>
            <p className="text-[11px] text-muted-foreground">
              Standard pre-approved copy for press releases, conference brochures, articles, and whitepapers.
            </p>
          </div>

          <div className="pt-1">
            <button
              onClick={() => copy(BOILERPLATE_TEXT, 'boilerplate')}
              className={copyButtonClass}
            >
              <CopyLabel copied={copiedKey === 'boilerplate'} label="Copy Boilerplate" copiedLabel="Copied to Clipboard!" />
            </button>
          </div>
        </div>
      </div>

      {/* 1-Click Press Assets Quick Bar */}
      <div className="p-3 sm:p-3.5 rounded-lg bg-surface border border-border flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border-strong font-bold">
            Press Pack
          </span>
          <span className="text-muted-foreground font-semibold text-xs">
            Direct Vector Assets for Journalists, Event Hosts &amp; Partners
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {PRESS_ASSETS.map((asset) => (
            <a
              key={asset.filename}
              href={asset.href}
              download={asset.filename}
              className="group inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-card hover:bg-brand-subtle text-foreground hover:text-brand border border-border-strong hover:border-primary/50 text-[11px] font-semibold transition-all shadow-2xs"
              title={asset.title}
            >
              <Download className="w-3.5 h-3.5 text-muted-foreground group-hover:text-brand transition-colors" />
              <span>{asset.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Press Inquiries Bar */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-secondary border border-border-strong flex items-center justify-center text-brand flex-shrink-0">
            <Mail className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-foreground">
              Media, Keynotes &amp; Co-Branding Inquiries
            </h4>
            <p className="text-[11px] text-muted-foreground">
              Need custom vector formats, event keynote approval, or high-res print lockups?
            </p>
          </div>
        </div>

        <a
          href="mailto:brand@broadsage.com"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-surface hover:bg-surface-hover border border-border-strong text-foreground hover:border-primary/60 text-xs font-mono font-semibold transition-all shadow-xs whitespace-nowrap"
        >
          <span>brand@broadsage.com</span>
        </a>
      </div>
    </div>
  );
};

export default PressBoilerplate;
