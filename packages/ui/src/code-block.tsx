'use client';

import * as React from 'react';
import { Terminal, Copy, Check } from 'lucide-react';
import { cn } from './lib/utils';
import { useClipboard } from './use-clipboard';

export interface CodeBlockProps {
  code: string;
  title?: string;
  language?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
  className?: string;
}

const TOKEN_REGEX =
  /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`|\b(?:import|from|export|function|return|const|let|var|type|interface|@import|@source)\b|<\/?[A-Za-z0-9_]+|\/?>|[{}()[\]:.,;=])/gm;

function highlightLine(line: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(TOKEN_REGEX.source, 'gm');

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let color = '#E4E4E7';
    if (token.startsWith('//') || token.startsWith('/*')) {
      color = '#71717A';
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      color = '#A7F3D0';
    } else if (
      /^(import|from|export|function|return|const|let|var|type|interface|@import|@source)$/.test(
        token,
      )
    ) {
      color = '#FB7185';
    } else if (token.startsWith('<') || token === '/>' || token === '>') {
      color = '#93C5FD';
    } else if (/^[{}()[\]:.,;=]$/.test(token)) {
      color = '#A1A1AA';
    }

    nodes.push(
      <span key={`${match.index}-${token}`} style={{ color }}>
        {token}
      </span>,
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes.length > 0 ? nodes : [' '];
}

export function CodeBlock({
  code,
  title = 'Terminal',
  language,
  showLineNumbers = true,
  highlightLines = [],
  className,
}: CodeBlockProps) {
  const { copiedKey, copy } = useClipboard();
  const copied = copiedKey === 'code';
  const lines = code.split('\n');

  return (
    <div
      className={cn(
        'my-4 rounded-xl border border-black/10 dark:border-white/10 bg-[#18181F] text-zinc-100 overflow-hidden shadow-md',
        className,
      )}
    >
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#20202A]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E11D48]" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300">
            <Terminal className="h-3.5 w-3.5 text-[#E11D48]" />
            {title}
            {language && (
              <span className="ml-1 rounded bg-white/5 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-zinc-400">
                {language}
              </span>
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={() => copy(code, 'code')}
          aria-label={copied ? 'Copied' : 'Copy code'}
          title={copied ? 'Copied!' : 'Copy code'}
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5 text-zinc-200 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
      <div className="py-3 overflow-x-auto text-[13px] font-mono leading-6">
        {lines.map((line, i) => {
          const lineNum = i + 1;
          const isHighlighted = highlightLines.includes(lineNum);
          return (
            <div
              key={i}
              className={cn(
                'flex px-4 transition-colors hover:bg-white/[0.04]',
                isHighlighted && 'bg-[#E11D48]/15 border-l-2 border-[#E11D48]',
              )}
            >
              {showLineNumbers && (
                <span className="select-none w-9 shrink-0 pr-3 mr-4 text-right text-zinc-500 border-r border-white/10">
                  {lineNum}
                </span>
              )}
              <span className="whitespace-pre">{highlightLine(line)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
