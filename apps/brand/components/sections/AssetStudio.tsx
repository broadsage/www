'use client';

import React, { useState } from 'react';
import BroadsageEmblem, { type BroadsageEmblemProps } from '@broadsage/ui/broadsage-emblem';
import { Download, Copy, Check, Sparkles } from 'lucide-react';
import { useClipboard } from '@broadsage/ui/use-clipboard';
import { serializeSvg, downloadMasterSvg, exportSvgToPng } from '@/lib/svgExport';
import { BRAND_ARCHIVE_HREF, BRAND_ARCHIVE_FILENAME, BRAND_ARCHIVE_SIZE } from '@/config/brand';

interface LogoMarkSpec {
  id: BroadsageEmblemProps['variant'];
  title: string;
  filename: string;
  badge: string;
  groundName: string;
  groundClass: string;
  previewContainerClass: string;
  dimensions: string;
  description: string;
  targetPngWidth: number;
  isLightPreview?: boolean;
}

const NEUTRAL_BADGE =
  'dark:bg-zinc-900 bg-zinc-100 dark:text-zinc-300 text-zinc-700 border dark:border-zinc-800 border-zinc-300';

const logoMarks: LogoMarkSpec[] = [
  {
    id: 'mark',
    title: 'Standalone Mark',
    filename: 'broadsage_logo_mark.svg',
    badge: 'Master Mark',
    groundName: 'Transparent',
    groundClass: 'bg-checker-dark border border-zinc-800',
    previewContainerClass: 'w-20 h-20 sm:w-24 sm:h-24',
    dimensions: '200 × 200 (Vector)',
    description: 'Primary transparent 30° isometric folded "b" emblem in Rose Crimson (#E11D48).',
    targetPngWidth: 2048,
  },
  {
    id: 'horizontal',
    title: 'Wordmark (Dark)',
    filename: 'broadsage_logo_horizontal.svg',
    badge: 'Dark UI',
    groundName: 'Transparent',
    groundClass: 'bg-checker-dark border border-zinc-800',
    previewContainerClass: 'w-full max-w-[215px] sm:max-w-[235px]',
    dimensions: '440 × 120 (Wide)',
    description: 'Transparent horizontal lockup pairing the Rose Crimson "b" with Pure White (#FFFFFF) type.',
    targetPngWidth: 3520,
  },
  {
    id: 'horizontal-light',
    title: 'Wordmark (Light)',
    filename: 'broadsage_logo_horizontal_light.svg',
    badge: 'Light UI',
    groundName: 'Transparent',
    groundClass: 'bg-checker-light border border-zinc-300 shadow-inner',
    previewContainerClass: 'w-full max-w-[215px] sm:max-w-[235px]',
    dimensions: '440 × 120 (Wide)',
    description: 'Transparent light-mode lockup in Rose Crimson (#E11D48) + Obsidian Charcoal (#151515) type.',
    targetPngWidth: 3520,
    isLightPreview: true,
  },
  {
    id: 'app-icon',
    title: 'OS App Launcher',
    filename: 'broadsage_app_icon.svg',
    badge: 'App Tile',
    groundName: 'macOS & Linux',
    groundClass: 'bg-[#151515] border border-zinc-800',
    previewContainerClass: 'w-20 h-20 sm:w-24 sm:h-24',
    dimensions: '1024 × 1024 (Squircle)',
    description: 'Contained continuous-squircle icon for OS docks, desktop launchers, and app stores.',
    targetPngWidth: 2048,
  },
  {
    id: 'monochrome-black',
    title: 'Mono Icon (Charcoal)',
    filename: 'broadsage_logo_monochrome_black.svg',
    badge: 'Print / Light',
    groundName: 'Transparent',
    groundClass: 'bg-checker-light border border-zinc-300 shadow-inner',
    previewContainerClass: 'w-20 h-20 sm:w-24 sm:h-24',
    dimensions: '200 × 200 (Vector)',
    description: 'Transparent single-ink Obsidian Charcoal (#151515) mark for print, docs, and engraving.',
    targetPngWidth: 2048,
    isLightPreview: true,
  },
  {
    id: 'monochrome-white',
    title: 'Mono Icon (White)',
    filename: 'broadsage_logo_monochrome_white.svg',
    badge: 'Dark / Stencil',
    groundName: 'Transparent',
    groundClass: 'bg-checker-dark border border-zinc-800',
    previewContainerClass: 'w-20 h-20 sm:w-24 sm:h-24',
    dimensions: '200 × 200 (Vector)',
    description: 'Transparent single-ink Pure White (#FFFFFF) mark for dark UIs, overlays, and apparel.',
    targetPngWidth: 2048,
  },
  {
    id: 'horizontal-mono-black',
    title: 'Mono Lockup (Charcoal)',
    filename: 'broadsage_logo_horizontal_mono_black.svg',
    badge: '1-Ink Print',
    groundName: 'Transparent',
    groundClass: 'bg-checker-light border border-zinc-300 shadow-inner',
    previewContainerClass: 'w-full max-w-[215px] sm:max-w-[235px]',
    dimensions: '440 × 120 (Wide)',
    description: 'Transparent 1-bit Obsidian Charcoal (#151515) horizontal lockup for monochrome media.',
    targetPngWidth: 3520,
    isLightPreview: true,
  },
  {
    id: 'horizontal-mono-white',
    title: 'Mono Lockup (White)',
    filename: 'broadsage_logo_horizontal_mono_white.svg',
    badge: '1-Ink Dark',
    groundName: 'Transparent',
    groundClass: 'bg-checker-dark border border-zinc-800',
    previewContainerClass: 'w-full max-w-[215px] sm:max-w-[235px]',
    dimensions: '440 × 120 (Wide)',
    description: 'Transparent 1-bit Pure White (#FFFFFF) horizontal lockup for photography and crimson bars.',
    targetPngWidth: 3520,
  },
];

type CanvasPreviewMode = 'auto' | 'checker' | 'white' | 'charcoal' | 'crimson';

const CANVAS_OPTIONS: { id: CanvasPreviewMode; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'checker', label: 'Transparent' },
  { id: 'white', label: 'White' },
  { id: 'charcoal', label: 'Charcoal' },
  { id: 'crimson', label: 'Crimson' },
];

export const AssetStudio: React.FC = () => {
  const { copiedKey, copy } = useClipboard({ timeoutMs: 2000 });
  const [exportingKey, setExportingKey] = useState<string | null>(null);
  const [canvasMode, setCanvasMode] = useState<CanvasPreviewMode>('auto');

  const handleCopySvg = (markId: string) => {
    const svgElem = document.getElementById(`mark-svg-${markId}`) as SVGElement | null;
    if (!svgElem) return;
    copy(serializeSvg(svgElem), markId);
  };

  const handleDownloadSvg = (markId: string, filename: string) => {
    const svgElem = document.getElementById(`mark-svg-${markId}`) as SVGElement | null;
    void downloadMasterSvg(`/logos/vector/${filename}`, svgElem, filename);
  };

  const handleDownloadPng = async (mark: LogoMarkSpec) => {
    const svgElem = document.getElementById(`mark-svg-${mark.id}`) as SVGElement | null;
    if (!svgElem) return;
    setExportingKey(mark.id ?? null);

    const targetWidth = mark.targetPngWidth;
    const targetHeight = mark.id?.startsWith('horizontal')
      ? Math.round(targetWidth * (120 / 440))
      : targetWidth;
    const filename = `${mark.filename.replace('.svg', '')}_${targetWidth}x${targetHeight}.png`;

    try {
      await exportSvgToPng(svgElem, targetWidth, targetHeight, filename);
    } catch (err) {
      console.error('PNG export failed:', err);
    } finally {
      setExportingKey(null);
    }
  };

  const actionButtonClass =
    'inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg dark:bg-zinc-900 dark:hover:bg-rose-500/10 dark:text-zinc-200 dark:border-zinc-800 bg-white hover:bg-rose-50/70 text-[#151515] hover:text-[#E11D48] dark:hover:text-rose-400 border border-zinc-300 hover:border-[#E11D48]/50 font-semibold text-[11px] transition-all active:scale-95 shadow-2xs';

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Live Canvas Background Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl dark:bg-[#18181B] bg-[#FAFAFA] border dark:border-zinc-800 border-zinc-200">
        <span className="text-xs font-semibold dark:text-zinc-300 text-zinc-700">
          Preview Canvas: <span className="font-normal dark:text-zinc-400 text-zinc-500">Test transparent marks on any surface</span>
        </span>
        <div className="flex items-center gap-1 p-1 rounded-lg dark:bg-zinc-900 bg-white border dark:border-zinc-800 border-zinc-200 overflow-x-auto">
          {CANVAS_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCanvasMode(opt.id)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                canvasMode === opt.id
                  ? 'bg-[#E11D48] text-white preserve-white shadow-xs'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#151515] dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {logoMarks.map((mark) => {
          const isCopied = copiedKey === mark.id;
          const isExporting = exportingKey === mark.id;

          let resolvedGroundClass = mark.groundClass;
          let resolvedGroundName = mark.groundName;
          let resolvedLight = mark.isLightPreview;

          if (canvasMode === 'checker') {
            resolvedGroundClass = mark.isLightPreview
              ? 'bg-checker-light border border-zinc-300 shadow-inner'
              : 'bg-checker-dark border border-zinc-800';
            resolvedGroundName = 'Transparent';
          } else if (canvasMode === 'white') {
            resolvedGroundClass = 'bg-[#FFFFFF] border border-zinc-300 shadow-inner';
            resolvedGroundName = 'Pure White';
            resolvedLight = true;
          } else if (canvasMode === 'charcoal') {
            resolvedGroundClass = 'bg-[#151515] border border-zinc-800';
            resolvedGroundName = 'Charcoal';
            resolvedLight = false;
          } else if (canvasMode === 'crimson') {
            resolvedGroundClass = 'bg-[#E11D48] border border-rose-700';
            resolvedGroundName = 'Rose Crimson';
            resolvedLight = false;
          }

          return (
            <div
              key={mark.id}
              className="glass-panel rounded-xl border dark:border-zinc-800 border-zinc-200 hover:border-zinc-600 dark:hover:border-zinc-700 transition-all duration-300 flex flex-col overflow-hidden shadow-md hover:shadow-lg group"
            >
              <div className="px-3.5 py-2.5 border-b dark:border-zinc-800 border-zinc-200 dark:bg-[#18181B] bg-[#FAFAFA] flex items-center justify-between gap-2 flex-shrink-0">
                <div className="space-y-0.5 min-w-0">
                  <h3 className="text-sm font-bold dark:text-white text-[#151515] tracking-tight truncate">
                    {mark.title}
                  </h3>
                  <p className="text-[10px] dark:text-zinc-400 text-zinc-500 font-mono">
                    {mark.dimensions}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider flex-shrink-0 ${NEUTRAL_BADGE}`}
                >
                  {mark.badge}
                </span>
              </div>

              <div className="flex-1 p-3 sm:p-3.5 flex flex-col items-center justify-center relative min-h-[155px] sm:min-h-[165px] dark:bg-[#151515] bg-zinc-100/70">
                <div
                  className={`w-full h-full min-h-[110px] sm:min-h-[118px] p-2 sm:p-3 rounded-lg ${resolvedGroundClass} ${
                    !resolvedLight ? 'preserve-dark' : ''
                  } flex items-center justify-center transition-all duration-300 group-hover:scale-[1.02] shadow-xs relative`}
                >
                  <div className={mark.previewContainerClass}>
                    <BroadsageEmblem id={`mark-svg-${mark.id}`} variant={mark.id} size="100%" />
                  </div>
                </div>

                <span className="mt-1.5 text-[9px] font-mono font-medium tracking-wider uppercase px-2 py-0.5 rounded-full dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 bg-white border border-zinc-300 text-zinc-700 shadow-2xs">
                  Canvas: <strong className="dark:text-zinc-200 text-[#151515]">{resolvedGroundName}</strong>
                </span>
              </div>

              <div className="p-3 sm:p-3.5 dark:bg-[#18181B] bg-[#FAFAFA] border-t dark:border-zinc-800 border-zinc-200 space-y-2.5 flex-shrink-0">
                <p className="text-[11px] dark:text-zinc-400 text-zinc-600 leading-snug min-h-[30px] line-clamp-2">
                  {mark.description}
                </p>

                <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                  <button
                    onClick={() => handleCopySvg(mark.id ?? '')}
                    className={actionButtonClass}
                    title="Copy inline SVG XML code to clipboard"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 dark:text-zinc-400 text-zinc-600" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleDownloadSvg(mark.id ?? '', mark.filename)}
                    className={actionButtonClass}
                    title={`Download vector file ${mark.filename}`}
                  >
                    <Download className="w-3 h-3 dark:text-zinc-400 text-zinc-600" />
                    <span>SVG</span>
                  </button>

                  <button
                    onClick={() => handleDownloadPng(mark)}
                    disabled={isExporting}
                    className={`${actionButtonClass} disabled:opacity-50`}
                    title={`Export transparent high-resolution PNG (${mark.targetPngWidth}px)`}
                  >
                    {isExporting ? (
                      <span className="text-zinc-400 font-mono text-[10px] animate-pulse">...</span>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3 text-[#E11D48] dark:text-rose-400" />
                        <span>PNG</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 1-Click Brand Kit Banner */}
      <div className="p-3.5 sm:p-4 rounded-xl theme-banner-gradient border dark:border-zinc-800 border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 shadow-md">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-9 h-9 rounded-lg dark:bg-zinc-900 bg-zinc-100 border dark:border-zinc-800 border-zinc-300 flex items-center justify-center text-[#E11D48] dark:text-rose-400 flex-shrink-0">
            <Download className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold dark:text-white text-[#151515]">Need the Entire Brand Kit at Once?</h4>
            <p className="text-xs dark:text-zinc-400 text-zinc-600">
              Download all 10 transparent logos, platform icons, design tokens, and usage rules in one archive.
            </p>
          </div>
        </div>

        <a
          href={BRAND_ARCHIVE_HREF}
          download={BRAND_ARCHIVE_FILENAME}
          className="preserve-white flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-xs shadow-md shadow-rose-950/25 transition-all hover:scale-[1.02] whitespace-nowrap"
        >
          <span>Download Brand Kit (ZIP)</span>
          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-black/25 text-white">
            {BRAND_ARCHIVE_SIZE}
          </span>
        </a>
      </div>
    </div>
  );
};

export default AssetStudio;
