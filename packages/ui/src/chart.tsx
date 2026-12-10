import * as React from 'react';
import { cn } from './lib/utils';

export interface ChartDatum {
  label: string;
  value: number;
}

export interface ChartProps {
  data: ChartDatum[];
  className?: string;
}

export function Chart({ data, className }: ChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div
      className={cn(
        'w-full max-w-md rounded-xl border border-black/10 dark:border-white/10 p-4',
        className,
      )}
    >
      <div className="flex items-end gap-3 h-40 pt-4">
        {data.map((d) => (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <div
              className="w-full rounded-t-md bg-[#E11D48] transition-all duration-300"
              style={{ height: `${(d.value / max) * 100}%` }}
              title={`${d.label}: ${d.value}`}
            />
            <span className="text-xs font-mono opacity-60">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
