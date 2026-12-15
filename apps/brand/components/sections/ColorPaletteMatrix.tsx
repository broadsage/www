'use client';

import React, { useState } from 'react';
import { Copy, Check, Code2, Terminal, Braces, ChevronDown, ChevronUp } from 'lucide-react';
import { useClipboard } from '@broadsage/ui/use-clipboard';
import { brand } from '@broadsage/tokens/brand';

interface ColorDefinition {
  name: string;
  role: string;
  hex: string;
  wcagBadge: string;
  usage: string;
  textLight?: boolean;
}

const masterColors: ColorDefinition[] = [
  {
    name: 'Rose Crimson',
    role: 'Primary Brand Mark',
    hex: brand.crimson,
    wcagBadge: '4.70:1 AA',
    usage: `Folded "b" mark & CTAs. 4.70:1 on ${brand.white} (AA); ~4.0:1 on ${brand.charcoal} (icons/UI only—use ${brand.crimsonSoft} for dark body text).`,
    textLight: true,
  },
  {
    name: 'Obsidian Charcoal',
    role: 'Primary Dark Ground & Logo Ink',
    hex: brand.charcoal,
    wcagBadge: '18.14:1 AAA',
    usage: 'Core dark viewport surface, logo dark ink, OS app/avatar tiles, and light-mode primary text.',
    textLight: true,
  },
  {
    name: 'Alabaster',
    role: 'Light Mode Canvas',
    hex: brand.alabaster,
    wcagBadge: '17.36:1 AAA',
    usage: `Primary light-mode page background, framing elevated ${brand.white} cards and modals.`,
    textLight: false,
  },
  {
    name: 'Pure White',
    role: 'Wordmark & Light Ground',
    hex: brand.white,
    wcagBadge: '18.14:1 AAA',
    usage: 'Dark-mode wordmark, headings, CTA typography, and crisp light-mode interfaces.',
    textLight: false,
  },
];

type TokenTab = 'tailwind-v4' | 'css' | 'json';

const TOKEN_TABS: { id: TokenTab; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'tailwind-v4', label: 'Tailwind v4', Icon: Terminal },
  { id: 'css', label: 'CSS Variables', Icon: Code2 },
  { id: 'json', label: 'JSON', Icon: Braces },
];

const toKebab = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const brandEntries = Object.entries(brand).map(([key, value]) => [toKebab(key), value] as const);

const SNIPPETS: Record<TokenTab, string> = {
  'tailwind-v4': `/* globals.css */
@import "tailwindcss";
@import "@broadsage/tokens/tailwind.css";

<!-- Semantic utilities switch with .light / .dark automatically -->
<body class="bg-background text-foreground">
  <p class="text-muted-foreground">Secondary copy</p>
  <a class="text-brand">Text-safe crimson link</a>
  <button class="bg-primary text-primary-foreground hover:bg-primary-hover">Get started</button>
  <div class="bg-card border border-border">Card</div>
  <div class="bg-broadsage-charcoal">Fixed brand constant</div>
</body>`,

  css: `/* Brand constants (theme-independent) */
:root {
${brandEntries.map(([name, value]) => `  --broadsage-${name}: ${value};`).join('\n')}
}

/* Key semantic roles (theme-aware, from @broadsage/tokens) */
.button {
  background: var(--primary);
  color: var(--primary-foreground);
}
.link {
  color: var(--brand);
}
body {
  background: var(--background);
  color: var(--foreground);
}`,

  json: JSON.stringify(
    {
      broadsage: Object.fromEntries(brandEntries.map(([name, value]) => [name, { value, type: 'color' }])),
    },
    null,
    2
  ),
};

const SWATCH_CHIP_LIGHT_TEXT = 'bg-broadsage-charcoal/40 text-broadsage-white';
const SWATCH_CHIP_DARK_TEXT = 'bg-broadsage-charcoal/10 text-broadsage-charcoal';

export const ColorPaletteMatrix: React.FC = () => {
  const { copiedKey, copy: copyToClipboard } = useClipboard({ timeoutMs: 1800 });
  const [showTokens, setShowTokens] = useState(false);
  const [activeTokenTab, setActiveTokenTab] = useState<TokenTab>('tailwind-v4');

  const activeSnippet = SNIPPETS[activeTokenTab];

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {masterColors.map((color, idx) => (
          <div
            key={color.hex}
            className="panel overflow-hidden hover:border-border-strong transition-all duration-300 flex flex-col justify-between group"
          >
            <button
              onClick={() => copyToClipboard(color.hex, `${idx}-hex`)}
              className="h-24 p-3 flex flex-col justify-between relative shadow-inner text-left cursor-pointer group/swatch outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ring-1 ring-inset ring-foreground/5"
              style={{ backgroundColor: color.hex }}
              title={`Click to copy HEX code ${color.hex}`}
              aria-label={`Copy ${color.name} HEX code ${color.hex}`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded backdrop-blur-md ${
                    color.textLight ? SWATCH_CHIP_LIGHT_TEXT : SWATCH_CHIP_DARK_TEXT
                  }`}
                >
                  {color.wcagBadge}
                </span>
                <span
                  className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded backdrop-blur-md opacity-0 group-hover/swatch:opacity-100 transition-opacity ${
                    color.textLight ? SWATCH_CHIP_LIGHT_TEXT : SWATCH_CHIP_DARK_TEXT
                  }`}
                >
                  {copiedKey === `${idx}-hex` ? 'Copied!' : 'Copy HEX'}
                </span>
              </div>
              <span
                className={`text-[11px] font-extrabold uppercase tracking-wider ${
                  color.textLight ? 'text-broadsage-white' : 'text-broadsage-charcoal'
                }`}
              >
                {color.role}
              </span>
            </button>

            <div className="p-3 sm:p-3.5 space-y-2.5 bg-card border-t border-border flex-1 flex flex-col">
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-foreground">{color.name}</h4>

                <button
                  onClick={() => copyToClipboard(color.hex, `${idx}-hex`)}
                  className="w-full flex items-center justify-between p-1.5 rounded-md font-mono text-xs bg-surface hover:bg-surface-hover text-foreground border border-border transition-colors group/row"
                >
                  <span className="text-[10px] text-subtle-foreground uppercase font-sans font-semibold">HEX</span>
                  <span className="font-bold flex items-center gap-1.5">
                    {copiedKey === `${idx}-hex` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success-foreground" />
                        <span className="text-success-foreground">Copied!</span>
                      </>
                    ) : (
                      <>
                        <span>{color.hex}</span>
                        <Copy className="w-3 h-3 text-subtle-foreground group-hover/row:text-foreground" />
                      </>
                    )}
                  </span>
                </button>
              </div>

              <p className="text-[11px] text-muted-foreground pt-1.5 border-t border-border leading-relaxed">
                {color.usage}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Copyable Code Tokens Studio */}
      <div className="panel overflow-hidden transition-all">
        <div className="p-3.5 sm:p-4 bg-surface border-b border-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-secondary border border-border-strong flex items-center justify-center text-brand shrink-0">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-foreground">
                  Copyable HEX Tokens
                </h4>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-secondary text-muted-foreground border border-border-strong">
                  4 Core Colors
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Ready-to-use snippets for Tailwind v4 (@broadsage/tokens), CSS variables, and JSON
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowTokens(!showTokens)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card hover:bg-brand-subtle text-foreground hover:text-brand text-xs font-semibold border border-border-strong hover:border-primary/50 transition-colors shadow-xs"
          >
            <span>{showTokens ? 'Collapse Code Tokens' : 'Expand Code Tokens'}</span>
            {showTokens ? (
              <ChevronUp className="w-3.5 h-3.5 text-subtle-foreground" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-subtle-foreground" />
            )}
          </button>
        </div>

        {showTokens && (
          <div className="transition-all duration-300">
            <div className="px-3.5 py-2.5 bg-muted border-b border-border flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-1 p-1 bg-card rounded-lg border border-border-strong text-xs font-semibold overflow-x-auto shadow-xs">
                {TOKEN_TABS.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTokenTab(id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                      activeTokenTab === id
                        ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => copyToClipboard(activeSnippet, `tab-${activeTokenTab}`)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-subtle hover:bg-primary/15 text-brand text-xs font-bold border border-brand-border transition-colors shadow-sm"
                title="Copy snippet to clipboard"
              >
                {copiedKey === `tab-${activeTokenTab}` ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-success-foreground" />
                    <span className="text-success-foreground">Copied Snippet!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Snippet</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-3.5 sm:p-4 bg-code-background overflow-x-auto">
              <pre className="font-mono text-xs text-code-foreground leading-relaxed">
                <code>{activeSnippet}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorPaletteMatrix;
