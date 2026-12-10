'use client';

import * as React from 'react';
import { cn } from './lib/utils';

export interface DropdownMenuProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function DropdownMenu({ trigger, children, className }: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative inline-block">
      <div onClick={() => setOpen((v) => !v)} className="inline-flex cursor-pointer">
        {trigger}
      </div>
      {open && (
        <div
          role="menu"
          onClick={() => setOpen(false)}
          className={cn(
            'absolute left-0 top-full mt-2 z-50 min-w-[180px] rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1C1C21] p-1.5 shadow-xl',
            className,
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function DropdownMenuItem({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      role="menuitem"
      className={cn(
        'flex w-full items-center rounded-lg px-3 py-2 text-sm text-left transition-colors hover:bg-[#E11D48]/10 hover:text-[#E11D48] cursor-pointer',
        className,
      )}
      {...props}
    />
  );
}
