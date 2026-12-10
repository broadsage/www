'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';

export interface CalendarProps {
  selected?: Date;
  onSelect?: (date: Date) => void;
  className?: string;
}

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function Calendar({ selected, onSelect, className }: CalendarProps) {
  const [view, setView] = React.useState(() => selected ?? new Date());
  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const isSelected = (day: number) =>
    selected &&
    selected.getFullYear() === year &&
    selected.getMonth() === month &&
    selected.getDate() === day;

  return (
    <div
      className={cn(
        'w-72 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1C1C21] p-4 shadow-sm',
        className,
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={() => setView(new Date(year, month - 1, 1))}
          className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm font-semibold">
          {view.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </span>
        <button
          type="button"
          onClick={() => setView(new Date(year, month + 1, 1))}
          className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs opacity-60 mb-1">
        {DAYS.map((d) => (
          <div key={d} className="py-1 font-mono">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {cells.map((day, idx) =>
          day === null ? (
            <div key={`empty-${idx}`} />
          ) : (
            <button
              key={day}
              type="button"
              onClick={() => onSelect?.(new Date(year, month, day))}
              className={cn(
                'h-8 w-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer mx-auto',
                isSelected(day)
                  ? 'bg-[#E11D48] text-white font-semibold'
                  : 'hover:bg-black/5 dark:hover:bg-white/10',
              )}
            >
              {day}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
