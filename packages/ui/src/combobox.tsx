'use client';

import * as React from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from './lib/utils';

export interface ComboboxOption {
  label: string;
  value: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function Combobox({
  options,
  value,
  onValueChange,
  placeholder = 'Select option...',
  className,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');

  const selected = options.find((o) => o.value === value);
  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className={cn('relative w-full max-w-xs', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-full items-center justify-between rounded-lg border border-black/15 dark:border-white/15 bg-white/50 dark:bg-[#151515]/80 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] cursor-pointer"
      >
        <span className={selected ? '' : 'opacity-50'}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronsUpDown className="h-4 w-4 opacity-50" />
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-2 z-50 w-full rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1C1C21] shadow-xl overflow-hidden">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full border-b border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-sm outline-none"
          />
          <div className="max-h-48 overflow-y-auto p-1">
            {filtered.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onValueChange?.(opt.value);
                  setOpen(false);
                  setQuery('');
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-left hover:bg-[#E11D48]/10 hover:text-[#E11D48] cursor-pointer"
              >
                <span>{opt.label}</span>
                {opt.value === value && <Check className="h-4 w-4 text-[#E11D48]" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
