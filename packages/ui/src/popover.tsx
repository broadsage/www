'use client';

import * as React from 'react';
import { cn } from './lib/utils';

export interface PopoverProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Popover({ trigger, children, className }: PopoverProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative inline-block">
      <div onClick={() => setOpen((v) => !v)} className="inline-flex cursor-pointer">
        {trigger}
      </div>
      {open && (
        <div
          className={cn(
            'absolute left-0 top-full mt-2 z-50 w-64 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1C1C21] p-4 shadow-xl',
            className,
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
