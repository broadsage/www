'use client';

import * as React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from './lib/utils';
import { Calendar } from './calendar';

export interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  placeholder?: string;
  className?: string;
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'Pick a date',
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className={cn('relative inline-block w-full max-w-xs', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-full items-center justify-between rounded-lg border border-black/15 dark:border-white/15 bg-white/50 dark:bg-[#151515]/80 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] cursor-pointer"
      >
        <span className={value ? '' : 'opacity-50'}>
          {value ? value.toLocaleDateString() : placeholder}
        </span>
        <CalendarIcon className="h-4 w-4 opacity-50" />
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-2 z-50">
          <Calendar
            selected={value}
            onSelect={(d) => {
              onChange?.(d);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
