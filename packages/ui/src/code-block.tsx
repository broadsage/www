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
    let color = 'var(--code-foreground)';
    if (token.startsWith('//') || token.startsWith('/*')) {
      color = 'var(--code-comment)';
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      color = 'var(--code-string)';
    } else if (
      /^(import|from|export|function|return|const|let|var|type|interface|@import|@source)$/.test(
        token,
      )
    ) {
      color = 'var(--code-keyword)';
    } else if (token.startsWith('<') || token === '/>' || token === '>') {
      color = 'var(--code-tag)';
    } else if (/^[{}()[\]:.,;=]$/.test(token)) {
      color = 'var(--code-punctuation)';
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
        // Code surfaces are always dark; scoping `dark` keeps nested semantic tokens consistent.
        'dark my-4 rounded-xl border border-code-border bg-code-background text-code-foreground overflow-hidden shadow-md',
        className,
      )}
    >
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-code-border bg-code-header">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
            <Terminal className="h-3.5 w-3.5 text-brand" />
            {title}
            {language && (
              <span className="ml-1 rounded bg-secondary px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-subtle-foreground">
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
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-code-border bg-secondary text-muted-foreground hover:bg-secondary-hover hover:text-foreground transition-colors cursor-pointer"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-success-foreground" />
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
                'flex px-4 transition-colors hover:bg-surface-hover/40',
                isHighlighted && 'bg-primary/15 border-l-2 border-primary',
              )}
            >
              {showLineNumbers && (
                <span className="select-none w-9 shrink-0 pr-3 mr-4 text-right text-subtle-foreground border-r border-code-border">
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
