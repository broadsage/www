'use client';

import * as React from 'react';
import { Search } from 'lucide-react';
import { cn } from './lib/utils';

export interface CommandItem {
  label: string;
  value: string;
  group?: string;
}

export interface CommandProps {
  items: CommandItem[];
  placeholder?: string;
  onSelect?: (value: string) => void;
  className?: string;
}

export function Command({
  items,
  placeholder = 'Type a command or search...',
  onSelect,
  className,
}: CommandProps) {
  const [query, setQuery] = React.useState('');
  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div
      className={cn(
        'w-full max-w-md rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1C1C21] shadow-lg overflow-hidden',
        className,
      )}
    >
      <div className="flex items-center border-b border-black/10 dark:border-white/10 px-3">
        <Search className="h-4 w-4 opacity-50 mr-2 shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="flex h-11 w-full bg-transparent text-sm outline-none placeholder:opacity-50"
        />
      </div>
      <div className="max-h-60 overflow-y-auto p-1.5">
        {filtered.length === 0 ? (
          <p className="py-6 text-center text-sm opacity-60">No results found.</p>
        ) : (
          filtered.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onSelect?.(item.value)}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-left hover:bg-[#E11D48]/10 hover:text-[#E11D48] transition-colors cursor-pointer"
            >
              <span>{item.label}</span>
              {item.group && (
                <span className="text-xs font-mono opacity-50">{item.group}</span>
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
