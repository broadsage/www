'use client';

import React, { useState } from 'react';
import BroadsageEmblem, { type BroadsageEmblemProps } from '@broadsage/ui/broadsage-emblem';
import { Download, Copy, Check, Sparkles } from 'lucide-react';
import { useClipboard } from '@broadsage/ui/use-clipboard';
import { serializeSvg, downloadMasterSvg, exportSvgToPng } from '@/lib/svgExport';
import { BRAND_ARCHIVE_HREF, BRAND_ARCHIVE_FILENAME, BRAND_ARCHIVE_SIZE } from '@/config/brand';
import { brand } from '@broadsage/tokens/brand';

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

const NEUTRAL_BADGE = 'bg-secondary text-muted-foreground border border-border-strong';

// Scoped theme (`dark`/`light`) is applied on the canvas element, so these follow it.
const CHECKER_DARK_GROUND = 'checker border border-border';
const CHECKER_LIGHT_GROUND = 'checker border border-border-strong shadow-inner';

const logoMarks: LogoMarkSpec[] = [
  {
    id: 'mark',
    title: 'Standalone Mark',
    filename: 'broadsage_logo_mark.svg',
    badge: 'Master Mark',
    groundName: 'Transparent',
    groundClass: CHECKER_DARK_GROUND,
    previewContainerClass: 'w-20 h-20 sm:w-24 sm:h-24',
    dimensions: '200 × 200 (Vector)',
    description: `Primary transparent 30° isometric folded "b" emblem in Rose Crimson (${brand.crimson}).`,
    targetPngWidth: 2048,
  },
  {
    id: 'horizontal',
    title: 'Wordmark (Dark)',
    filename: 'broadsage_logo_horizontal.svg',
    badge: 'Dark UI',
    groundName: 'Transparent',
    groundClass: CHECKER_DARK_GROUND,
    previewContainerClass: 'w-full max-w-[215px] sm:max-w-[235px]',
    dimensions: '440 × 120 (Wide)',
    description: `Transparent horizontal lockup pairing the Rose Crimson "b" with Pure White (${brand.white}) type.`,
    targetPngWidth: 3520,
  },
  {
    id: 'horizontal-light',
    title: 'Wordmark (Light)',
    filename: 'broadsage_logo_horizontal_light.svg',
    badge: 'Light UI',
    groundName: 'Transparent',
    groundClass: CHECKER_LIGHT_GROUND,
    previewContainerClass: 'w-full max-w-[215px] sm:max-w-[235px]',
    dimensions: '440 × 120 (Wide)',
    description: `Transparent light-mode lockup in Rose Crimson (${brand.crimson}) + Obsidian Charcoal (${brand.charcoal}) type.`,
    targetPngWidth: 3520,
    isLightPreview: true,
  },
  {
    id: 'app-icon',
    title: 'OS App Launcher',
    filename: 'broadsage_app_icon.svg',
    badge: 'App Tile',
    groundName: 'macOS & Linux',
    groundClass: 'bg-broadsage-charcoal border border-border',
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
    groundClass: CHECKER_LIGHT_GROUND,
    previewContainerClass: 'w-20 h-20 sm:w-24 sm:h-24',
    dimensions: '200 × 200 (Vector)',
    description: `Transparent single-ink Obsidian Charcoal (${brand.charcoal}) mark for print, docs, and engraving.`,
    targetPngWidth: 2048,
    isLightPreview: true,
  },
  {
    id: 'monochrome-white',
    title: 'Mono Icon (White)',
    filename: 'broadsage_logo_monochrome_white.svg',
    badge: 'Dark / Stencil',
    groundName: 'Transparent',
    groundClass: CHECKER_DARK_GROUND,
    previewContainerClass: 'w-20 h-20 sm:w-24 sm:h-24',
    dimensions: '200 × 200 (Vector)',
    description: `Transparent single-ink Pure White (${brand.white}) mark for dark UIs, overlays, and apparel.`,
    targetPngWidth: 2048,
  },
  {
    id: 'horizontal-mono-black',
    title: 'Mono Lockup (Charcoal)',
    filename: 'broadsage_logo_horizontal_mono_black.svg',
    badge: '1-Ink Print',
    groundName: 'Transparent',
    groundClass: CHECKER_LIGHT_GROUND,
    previewContainerClass: 'w-full max-w-[215px] sm:max-w-[235px]',
    dimensions: '440 × 120 (Wide)',
    description: `Transparent 1-bit Obsidian Charcoal (${brand.charcoal}) horizontal lockup for monochrome media.`,
    targetPngWidth: 3520,
    isLightPreview: true,
  },
  {
    id: 'horizontal-mono-white',
    title: 'Mono Lockup (White)',
    filename: 'broadsage_logo_horizontal_mono_white.svg',
    badge: '1-Ink Dark',
    groundName: 'Transparent',
    groundClass: CHECKER_DARK_GROUND,
    previewContainerClass: 'w-full max-w-[215px] sm:max-w-[235px]',
    dimensions: '440 × 120 (Wide)',
    description: `Transparent 1-bit Pure White (${brand.white}) horizontal lockup for photography and crimson bars.`,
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
    'inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-card hover:bg-brand-subtle text-foreground hover:text-brand border border-border-strong hover:border-primary/50 font-semibold text-[11px] transition-all active:scale-95 shadow-2xs';

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Live Canvas Background Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-surface border border-border">
        <span className="text-xs font-semibold text-muted-foreground">
          Preview Canvas: <span className="font-normal text-subtle-foreground">Test transparent marks on any surface</span>
        </span>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-card border border-border overflow-x-auto">
          {CANVAS_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCanvasMode(opt.id)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                canvasMode === opt.id
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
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
            resolvedGroundClass = mark.isLightPreview ? CHECKER_LIGHT_GROUND : CHECKER_DARK_GROUND;
            resolvedGroundName = 'Transparent';
          } else if (canvasMode === 'white') {
            resolvedGroundClass = 'bg-broadsage-white border border-border-strong shadow-inner';
            resolvedGroundName = 'Pure White';
            resolvedLight = true;
          } else if (canvasMode === 'charcoal') {
            resolvedGroundClass = 'bg-broadsage-charcoal border border-border';
            resolvedGroundName = 'Charcoal';
            resolvedLight = false;
          } else if (canvasMode === 'crimson') {
            resolvedGroundClass = 'bg-broadsage-crimson border border-broadsage-crimson-hover';
            resolvedGroundName = 'Rose Crimson';
            resolvedLight = false;
          }

          return (
            <div
              key={mark.id}
              className="panel hover:border-border-strong transition-all duration-300 flex flex-col overflow-hidden group"
            >
              <div className="px-3.5 py-2.5 border-b border-border bg-surface flex items-center justify-between gap-2 flex-shrink-0">
                <div className="space-y-0.5 min-w-0">
                  <h3 className="text-sm font-bold text-foreground tracking-tight truncate">
                    {mark.title}
                  </h3>
                  <p className="text-[10px] text-subtle-foreground font-mono">
                    {mark.dimensions}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider flex-shrink-0 ${NEUTRAL_BADGE}`}
                >
                  {mark.badge}
                </span>
              </div>

              <div className="flex-1 p-3 sm:p-3.5 flex flex-col items-center justify-center relative min-h-[155px] sm:min-h-[165px] bg-muted/70">
                <div
                  className={`w-full h-full min-h-[110px] sm:min-h-[118px] p-2 sm:p-3 rounded-lg ${resolvedLight ? 'light' : 'dark'} ${resolvedGroundClass} flex items-center justify-center transition-all duration-300 group-hover:scale-[1.02] shadow-xs relative`}
                >
                  <div className={mark.previewContainerClass}>
                    <BroadsageEmblem id={`mark-svg-${mark.id}`} variant={mark.id} size="100%" />
                  </div>
                </div>

                <span className="mt-1.5 text-[9px] font-mono font-medium tracking-wider uppercase px-2 py-0.5 rounded-full bg-card border border-border-strong text-muted-foreground shadow-2xs">
                  Canvas: <strong className="text-foreground">{resolvedGroundName}</strong>
                </span>
              </div>

              <div className="p-3 sm:p-3.5 bg-surface border-t border-border space-y-2.5 flex-shrink-0">
                <p className="text-[11px] text-muted-foreground leading-snug min-h-[30px] line-clamp-2">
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
                        <Check className="w-3 h-3 text-success-foreground" />
                        <span className="text-success-foreground font-bold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-muted-foreground" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleDownloadSvg(mark.id ?? '', mark.filename)}
                    className={actionButtonClass}
                    title={`Download vector file ${mark.filename}`}
                  >
                    <Download className="w-3 h-3 text-muted-foreground" />
                    <span>SVG</span>
                  </button>

                  <button
                    onClick={() => handleDownloadPng(mark)}
                    disabled={isExporting}
                    className={`${actionButtonClass} disabled:opacity-50`}
                    title={`Export transparent high-resolution PNG (${mark.targetPngWidth}px)`}
                  >
                    {isExporting ? (
                      <span className="text-subtle-foreground font-mono text-[10px] animate-pulse">...</span>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3 text-brand" />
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
      <div className="panel-sheen-brand p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-9 h-9 rounded-lg bg-secondary border border-border-strong flex items-center justify-center text-brand flex-shrink-0">
            <Download className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-foreground">Need the Entire Brand Kit at Once?</h4>
            <p className="text-xs text-muted-foreground">
              Download all 10 transparent logos, platform icons, design tokens, and usage rules in one archive.
            </p>
          </div>
        </div>

        <a
          href={BRAND_ARCHIVE_HREF}
          download={BRAND_ARCHIVE_FILENAME}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs shadow-md shadow-primary/20 transition-all hover:scale-[1.02] whitespace-nowrap"
        >
          <span>Download Brand Kit (ZIP)</span>
          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-overlay/40 text-primary-foreground">
            {BRAND_ARCHIVE_SIZE}
          </span>
        </a>
      </div>
    </div>
  );
};

export default AssetStudio;
