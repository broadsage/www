'use client';

import * as React from 'react';
import { cn } from './lib/utils';

interface RadioContextValue {
  value: string;
  onChange: (val: string) => void;
}

const RadioContext = React.createContext<RadioContextValue | null>(null);

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export function RadioGroup({
  value: controlled,
  defaultValue = '',
  onValueChange,
  className,
  children,
  ...props
}: RadioGroupProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const value = controlled ?? uncontrolled;
  const onChange = (next: string) => {
    if (controlled === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  return (
    <RadioContext.Provider value={{ value, onChange }}>
      <div role="radiogroup" className={cn('grid gap-2', className)} {...props}>
        {children}
      </div>
    </RadioContext.Provider>
  );
}

export interface RadioGroupItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function RadioGroupItem({
  value,
  className,
  ...props
}: RadioGroupItemProps) {
  const ctx = React.useContext(RadioContext);
  const checked = ctx?.value === value;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={() => ctx?.onChange(value)}
      className={cn(
        'h-4 w-4 rounded-full border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] cursor-pointer',
        checked ? 'border-[#E11D48]' : 'border-black/25 dark:border-white/25',
        className,
      )}
      {...props}
    >
      {checked && <span className="h-2 w-2 rounded-full bg-[#E11D48]" />}
    </button>
  );
}
