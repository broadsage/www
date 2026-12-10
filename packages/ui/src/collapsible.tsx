'use client';

import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from './lib/utils';

export interface CollapsibleProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Collapsible({
  title,
  defaultOpen = false,
  children,
  className,
}: CollapsibleProps) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div
      className={cn(
        'rounded-xl border border-black/10 dark:border-white/10 p-4',
        className,
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-sm font-medium cursor-pointer"
      >
        <span>{title}</span>
        <ChevronDown
          className={cn('h-4 w-4 transition-transform duration-200', open && 'rotate-180')}
        />
      </button>
      {open && <div className="mt-3 pt-3 border-t border-black/10 dark:border-white/10 text-sm opacity-80">{children}</div>}
    </div>
  );
}
