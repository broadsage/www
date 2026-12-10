'use client';

import * as React from 'react';
import { cn } from './lib/utils';

export interface InputOTPProps {
  length?: number;
  onComplete?: (code: string) => void;
  className?: string;
}

export function InputOTP({ length = 6, onComplete, className }: InputOTPProps) {
  const [values, setValues] = React.useState<string[]>(Array(length).fill(''));
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (idx: number, val: string) => {
    const char = val.slice(-1);
    const next = [...values];
    next[idx] = char;
    setValues(next);
    if (char && idx < length - 1) refs.current[idx + 1]?.focus();
    if (next.every(Boolean)) onComplete?.(next.join(''));
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {values.map((v, idx) => (
        <input
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={v}
          onChange={(e) => handleChange(idx, e.target.value)}
          className="h-10 w-10 rounded-lg border border-black/15 dark:border-white/15 bg-white/50 dark:bg-[#151515]/80 text-center font-mono text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
        />
      ))}
    </div>
  );
}
