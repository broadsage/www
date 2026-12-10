'use client';

import React from 'react';
import { FileText, Sparkles, Mail, Download } from 'lucide-react';
import { useClipboard } from '@broadsage/ui/use-clipboard';
import CopyLabel from '@broadsage/ui/copy-label';

const PITCH_TEXT =
  'Broadsage is an enterprise open-source software company delivering cloud-native applications, managed platforms, and developer tooling — Broad Vision, Sage Guidance, Open to Everyone.';

const BOILERPLATE_TEXT =
  'Broadsage is an enterprise open-source software company delivering production applications, managed cloud platforms, and agentic engineering tools. With core OSS projects licensed under Apache 2.0, Broadsage provides hardened application architectures, sovereign developer runtimes, and 24/7 operational support—empowering engineering teams with mission-critical stability and zero vendor lock-in.';

const PRESS_ASSETS = [
  { href: '/logos/vector/broadsage_logo_mark.svg', filename: 'broadsage_logo_mark.svg', label: 'Rose Mark (SVG)', title: 'Download Transparent Rose Crimson Mark (SVG)' },
  { href: '/logos/vector/broadsage_logo_horizontal.svg', filename: 'broadsage_logo_horizontal.svg', label: 'Wordmark Dark (SVG)', title: 'Download Transparent Horizontal Wordmark (SVG)' },
  { href: '/logos/vector/broadsage_logo_horizontal_light.svg', filename: 'broadsage_logo_horizontal_light.svg', label: 'Wordmark Light (SVG)', title: 'Download Transparent Light Horizontal Wordmark (SVG)' },
];

export const PressBoilerplate: React.FC = () => {
  const { copiedKey, copy } = useClipboard({ timeoutMs: 2000 });

  return (
    <div className="space-y-3.5 sm:space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        {/* Card 1: 1-Sentence Pitch */}
        <div className="glass-panel p-4 sm:p-5 rounded-xl border dark:border-zinc-800 border-zinc-200 hover:border-zinc-600 dark:hover:border-zinc-700 transition-all flex flex-col justify-between space-y-3 theme-card-gradient">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md dark:bg-zinc-900 bg-zinc-100 dark:text-zinc-200 text-[#151515] border dark:border-zinc-800 border-zinc-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-[#E11D48] dark:text-rose-400" /> Elevator Pitch
              </span>
              <span className="text-[10px] font-mono text-zinc-500">18 words</span>
            </div>
            <p className="text-xs sm:text-sm dark:text-zinc-200 text-[#151515] leading-relaxed font-medium">
              "{PITCH_TEXT}"
            </p>
            <p className="text-[11px] dark:text-zinc-400 text-zinc-600">
              Ideal for event speaker bios, social headers, partner directory listings, and sponsor slides.
            </p>
          </div>

          <div className="pt-1">
            <button
              onClick={() => copy(PITCH_TEXT, 'pitch')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-lg dark:bg-rose-500/10 dark:hover:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/25 bg-rose-50 hover:bg-rose-100 text-[#BE123C] border border-rose-200 font-semibold text-xs transition-all active:scale-95 shadow-xs"
            >
              <CopyLabel copied={copiedKey === 'pitch'} label="Copy Pitch" copiedLabel="Copied to Clipboard!" />
            </button>
          </div>
        </div>

        {/* Card 2: Standard Boilerplate */}
        <div className="glass-panel p-4 sm:p-5 rounded-xl border dark:border-zinc-800 border-zinc-200 hover:border-zinc-600 dark:hover:border-zinc-700 transition-all flex flex-col justify-between space-y-3 theme-card-gradient">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md dark:bg-zinc-900 bg-zinc-100 dark:text-zinc-200 text-[#151515] border dark:border-zinc-800 border-zinc-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                <FileText className="w-3 h-3 text-[#E11D48] dark:text-rose-400" /> Official Press Boilerplate
              </span>
              <span className="text-[10px] font-mono text-zinc-500">43 words</span>
            </div>
            <p className="text-xs sm:text-sm dark:text-zinc-200 text-[#151515] leading-relaxed">
              "{BOILERPLATE_TEXT}"
            </p>
            <p className="text-[11px] dark:text-zinc-400 text-zinc-600">
              Standard pre-approved copy for press releases, conference brochures, articles, and whitepapers.
            </p>
          </div>

          <div className="pt-1">
            <button
              onClick={() => copy(BOILERPLATE_TEXT, 'boilerplate')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-lg dark:bg-rose-500/10 dark:hover:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/25 bg-rose-50 hover:bg-rose-100 text-[#BE123C] border border-rose-200 font-semibold text-xs transition-all active:scale-95 shadow-xs"
            >
              <CopyLabel copied={copiedKey === 'boilerplate'} label="Copy Boilerplate" copiedLabel="Copied to Clipboard!" />
            </button>
          </div>
        </div>
      </div>

      {/* 1-Click Press Assets Quick Bar */}
      <div className="p-3 sm:p-3.5 rounded-lg dark:bg-[#18181B] bg-[#FAFAFA] border dark:border-zinc-800 border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full dark:bg-zinc-900 bg-zinc-200/70 dark:text-zinc-300 text-[#151515] border dark:border-zinc-800 border-zinc-300 font-bold">
            Press Pack
          </span>
          <span className="dark:text-zinc-300 text-zinc-700 font-semibold text-xs">
            Direct Vector Assets for Journalists, Event Hosts &amp; Partners
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {PRESS_ASSETS.map((asset) => (
            <a
              key={asset.filename}
              href={asset.href}
              download={asset.filename}
              className="group inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg dark:bg-zinc-900 dark:hover:bg-rose-500/10 dark:text-zinc-200 dark:border-zinc-800 bg-white hover:bg-rose-50/70 text-[#151515] hover:text-[#E11D48] dark:hover:text-rose-400 border border-zinc-300 hover:border-[#E11D48]/50 text-[11px] font-semibold transition-all shadow-2xs"
              title={asset.title}
            >
              <Download className="w-3.5 h-3.5 dark:text-zinc-400 text-zinc-600 group-hover:text-[#E11D48] dark:group-hover:text-rose-400 transition-colors" />
              <span>{asset.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Press Inquiries Bar */}
      <div className="p-3.5 sm:p-4 rounded-xl dark:bg-[#18181B] bg-white border dark:border-zinc-800 border-zinc-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg dark:bg-zinc-900 bg-zinc-100 border dark:border-zinc-800 border-zinc-300 flex items-center justify-center text-[#E11D48] dark:text-rose-400 flex-shrink-0">
            <Mail className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold dark:text-white text-[#151515]">
              Media, Keynotes &amp; Co-Branding Inquiries
            </h4>
            <p className="text-[11px] dark:text-zinc-400 text-zinc-600">
              Need custom vector formats, event keynote approval, or high-res print lockups?
            </p>
          </div>
        </div>

        <a
          href="mailto:brand@broadsage.com"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-700 dark:text-white bg-zinc-50 hover:bg-zinc-100 border border-zinc-300 text-[#151515] hover:border-[#E11D48]/60 text-xs font-mono font-semibold transition-all shadow-xs whitespace-nowrap"
        >
          <span>brand@broadsage.com</span>
        </a>
      </div>
    </div>
  );
};

export default PressBoilerplate;
