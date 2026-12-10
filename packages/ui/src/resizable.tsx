'use client';

import * as React from 'react';
import { cn } from './lib/utils';

export interface ResizableProps {
  left: React.ReactNode;
  right: React.ReactNode;
  defaultSplit?: number;
  className?: string;
}

export function Resizable({
  left,
  right,
  defaultSplit = 50,
  className,
}: ResizableProps) {
  const [split, setSplit] = React.useState(defaultSplit);

  return (
    <div
      className={cn(
        'flex w-full rounded-xl border border-black/10 dark:border-white/10 overflow-hidden min-h-[140px]',
        className,
      )}
    >
      <div style={{ width: `${split}%` }} className="p-4">
        {left}
      </div>
      <div
        role="separator"
        aria-orientation="vertical"
        onClick={() => setSplit((s) => (s === 50 ? 35 : 50))}
        title="Click to toggle split"
        className="w-1.5 bg-black/10 dark:bg-white/10 hover:bg-[#E11D48] transition-colors cursor-col-resize shrink-0"
      />
      <div style={{ width: `${100 - split}%` }} className="p-4">
        {right}
      </div>
    </div>
  );
}
