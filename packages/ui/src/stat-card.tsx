import * as React from 'react';
import { cn } from './lib/utils';

export interface StatCardProps {
  label: string;
  value: string | number;
  delta?: string;
  className?: string;
}

export function StatCard({ label, value, delta, className }: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#1C1C21]/85 p-5 shadow-sm',
        className,
      )}
    >
      <p className="text-xs font-mono uppercase tracking-wider opacity-60">
        {label}
      </p>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="text-2xl font-bold tracking-tight">{value}</span>
        {delta && (
          <span className="text-xs font-mono font-medium text-[#E11D48]">
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}
