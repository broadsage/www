'use client';

import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from './lib/utils';

export interface CheckboxProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ className, checked: controlled, defaultChecked = false, onCheckedChange, ...props }, ref) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultChecked);
    const checked = controlled ?? uncontrolled;

    const toggle = () => {
      const next = !checked;
      if (controlled === undefined) setUncontrolled(next);
      onCheckedChange?.(next);
    };

    return (
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        ref={ref}
        onClick={toggle}
        className={cn(
          'peer h-4 w-4 shrink-0 rounded border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center cursor-pointer',
          checked
            ? 'bg-[#E11D48] border-[#E11D48] text-white'
            : 'border-black/25 dark:border-white/25 bg-transparent',
          className,
        )}
        {...props}
      >
        {checked && <Check className="h-3 w-3 stroke-[3]" />}
      </button>
    );
  },
);
Checkbox.displayName = 'Checkbox';
