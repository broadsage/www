'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check, Code2, Terminal, FileCode, Braces, ChevronDown, ChevronUp } from 'lucide-react';
import { useClipboard } from '@broadsage/ui/use-clipboard';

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
    hex: '#E11D48',
    wcagBadge: '4.70:1 AA',
    usage: 'Folded "b" mark & CTAs. 4.70:1 on #FFFFFF (AA); ~4.0:1 on #151515 (icons/UI only—use #FB7185 for dark body text).',
    textLight: true,
  },
  {
    name: 'Deep Nocturne',
    role: 'Campaign & Accent Canvas',
    hex: '#19122F',
    wcagBadge: '16.45:1 AAA',
    usage: 'Optional deep indigo ground for editorial slides, banners, and dark campaign backdrops.',
    textLight: true,
  },
  {
    name: 'Obsidian Charcoal',
    role: 'Primary Dark Ground',
    hex: '#151515',
    wcagBadge: '18.14:1 AAA',
    usage: 'Core dark viewport surface, OS app/avatar tiles, card containers, and light-mode wordmark ink.',
    textLight: true,
  },
  {
    name: 'Pure White',
    role: 'Wordmark & Light Ground',
    hex: '#FFFFFF',
    wcagBadge: '18.14:1 AAA',
    usage: 'Dark-mode wordmark, headings, CTA typography, and crisp light-mode interfaces.',
    textLight: false,
  },
];

type TokenTab = 'tailwind-v4' | 'tailwind-v3' | 'css' | 'json';

const TOKEN_TABS: { id: TokenTab; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'tailwind-v4', label: 'Tailwind v4', Icon: Terminal },
  { id: 'tailwind-v3', label: 'Tailwind v3', Icon: FileCode },
  { id: 'css', label: 'CSS Variables', Icon: Code2 },
  { id: 'json', label: 'JSON', Icon: Braces },
];

export const ColorPaletteMatrix: React.FC = () => {
  const { copiedKey, copy: copyToClipboard } = useClipboard({ timeoutMs: 1800 });
  const [showTokens, setShowTokens] = useState(false);
  const [activeTokenTab, setActiveTokenTab] = useState<TokenTab>('tailwind-v4');

  const snippets = useMemo(() => {
    const tailwindV4 = `@theme {
  --color-broadsage-crimson: #E11D48;
  --color-broadsage-nocturne: #19122F;
  --color-broadsage-charcoal: #151515;
  --color-broadsage-white: #FFFFFF;
}`;

    const tailwindV3 = `/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        broadsage: {
          crimson: '#E11D48',
          nocturne: '#19122F',
          charcoal: '#151515',
          white: '#FFFFFF',
        },
      },
    },
  },
};`;

    const cssVars = `:root {
  --broadsage-crimson: #E11D48;
  --broadsage-nocturne: #19122F;
  --broadsage-charcoal: #151515;
  --broadsage-white: #FFFFFF;
}`;

    const jsonTokens = JSON.stringify(
      {
        broadsage: {
          crimson: { value: '#E11D48', type: 'color' },
          nocturne: { value: '#19122F', type: 'color' },
          charcoal: { value: '#151515', type: 'color' },
          white: { value: '#FFFFFF', type: 'color' },
        },
      },
      null,
      2
    );

    return {
      'tailwind-v4': tailwindV4,
      'tailwind-v3': tailwindV3,
      css: cssVars,
      json: jsonTokens,
    };
  }, []);

  const activeSnippet = snippets[activeTokenTab];

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {masterColors.map((color, idx) => (
          <div
            key={color.hex}
            className="glass-panel overflow-hidden rounded-xl border dark:border-zinc-800 border-zinc-200 hover:border-zinc-600 dark:hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between group shadow-md hover:shadow-lg"
          >
            <button
              onClick={() => copyToClipboard(color.hex, `${idx}-hex`)}
              className={`h-24 p-3 flex flex-col justify-between relative shadow-inner text-left cursor-pointer group/swatch outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ring-1 ring-inset ring-black/5 dark:ring-white/5 ${
                color.textLight ? 'preserve-white' : ''
              }`}
              style={{ backgroundColor: color.hex }}
              title={`Click to copy HEX code ${color.hex}`}
              aria-label={`Copy ${color.name} HEX code ${color.hex}`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded backdrop-blur-md ${
                    color.textLight ? 'bg-black/40 text-white' : 'bg-zinc-900/10 text-[#151515]'
                  }`}
                >
                  {color.wcagBadge}
                </span>
                <span
                  className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded backdrop-blur-md opacity-0 group-hover/swatch:opacity-100 transition-opacity ${
                    color.textLight ? 'bg-black/40 text-white' : 'bg-zinc-900/10 text-[#151515]'
                  }`}
                >
                  {copiedKey === `${idx}-hex` ? 'Copied!' : 'Copy HEX'}
                </span>
              </div>
              <span
                className={`text-[11px] font-extrabold uppercase tracking-wider ${
                  color.textLight ? 'text-white' : 'text-[#151515]'
                }`}
              >
                {color.role}
              </span>
            </button>

            <div className="p-3 sm:p-3.5 space-y-2.5 dark:bg-[#18181B] bg-white border-t dark:border-zinc-800 border-zinc-200 flex-1 flex flex-col">
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold dark:text-white text-[#151515]">{color.name}</h4>

                <button
                  onClick={() => copyToClipboard(color.hex, `${idx}-hex`)}
                  className="w-full flex items-center justify-between p-1.5 rounded-md font-mono text-xs dark:bg-[#151515] bg-[#FAFAFA] dark:hover:bg-zinc-900 hover:bg-zinc-100 dark:text-zinc-200 text-[#151515] border dark:border-zinc-800 border-zinc-200 transition-colors group/row"
                >
                  <span className="text-[10px] text-zinc-500 uppercase font-sans font-semibold">HEX</span>
                  <span className="font-bold flex items-center gap-1.5">
                    {copiedKey === `${idx}-hex` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <span>{color.hex}</span>
                        <Copy className="w-3 h-3 text-zinc-500 group-hover/row:text-[#151515] dark:group-hover/row:text-white" />
                      </>
                    )}
                  </span>
                </button>
              </div>

              <p className="text-[11px] dark:text-zinc-400 text-zinc-600 pt-1.5 border-t dark:border-zinc-800 border-zinc-200 leading-relaxed">
                {color.usage}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Copyable Code Tokens Studio */}
      <div className="glass-panel rounded-xl border dark:border-zinc-800 border-zinc-200 overflow-hidden transition-all">
        <div className="p-3.5 sm:p-4 dark:bg-[#18181B] bg-[#FAFAFA] border-b dark:border-zinc-800 border-zinc-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg dark:bg-zinc-900 bg-zinc-100 border dark:border-zinc-800 border-zinc-300 flex items-center justify-center text-[#E11D48] dark:text-rose-400 shrink-0">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold dark:text-white text-[#151515]">
                  Copyable HEX Tokens
                </h4>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded dark:bg-zinc-900 bg-zinc-200/70 dark:text-zinc-300 text-zinc-700 border dark:border-zinc-800 border-zinc-300">
                  4 Core Colors
                </span>
              </div>
              <p className="text-[11px] dark:text-zinc-400 text-zinc-600 mt-0.5">
                Ready-to-use snippets for Tailwind v4 (@theme), Tailwind v3, CSS variables, and JSON
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowTokens(!showTokens)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg dark:bg-zinc-900 bg-white hover:bg-rose-50/70 dark:hover:bg-rose-500/10 dark:text-zinc-200 text-[#151515] hover:text-[#E11D48] dark:hover:text-rose-400 text-xs font-semibold border dark:border-zinc-800 border-zinc-300 hover:border-[#E11D48]/50 transition-colors shadow-xs"
          >
            <span>{showTokens ? 'Collapse Code Tokens' : 'Expand Code Tokens'}</span>
            {showTokens ? (
              <ChevronUp className="w-3.5 h-3.5 text-zinc-400" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
            )}
          </button>
        </div>

        {showTokens && (
          <div className="transition-all duration-300">
            <div className="px-3.5 py-2.5 dark:bg-[#151515] bg-zinc-100 border-b dark:border-zinc-800 border-zinc-200 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-1 p-1 dark:bg-zinc-900 bg-white rounded-lg border dark:border-zinc-800 border-zinc-300 text-xs font-semibold overflow-x-auto shadow-xs">
                {TOKEN_TABS.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTokenTab(id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                      activeTokenTab === id
                        ? 'bg-[#E11D48] text-white font-bold shadow-sm preserve-white'
                        : 'dark:text-zinc-400 text-zinc-600 dark:hover:text-white hover:text-[#151515]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => copyToClipboard(activeSnippet, `tab-${activeTokenTab}`)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg dark:bg-rose-500/10 dark:hover:bg-rose-500/20 bg-rose-50 hover:bg-rose-100 dark:text-rose-300 text-[#BE123C] text-xs font-bold border dark:border-rose-500/25 border-rose-200 transition-colors shadow-sm"
                title="Copy snippet to clipboard"
              >
                {copiedKey === `tab-${activeTokenTab}` ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied Snippet!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Snippet</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-3.5 sm:p-4 bg-[#151515] overflow-x-auto preserve-dark">
              <pre className="font-mono text-xs text-zinc-300 leading-relaxed">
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
