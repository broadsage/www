'use client';

import * as React from 'react';
import { cn } from './lib/utils';

export interface ToggleProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, pressed: controlled, defaultPressed = false, onPressedChange, ...props }, ref) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultPressed);
    const pressed = controlled ?? uncontrolled;

    const handleClick = () => {
      const next = !pressed;
      if (controlled === undefined) setUncontrolled(next);
      onPressedChange?.(next);
    };

    return (
      <button
        type="button"
        aria-pressed={pressed}
        ref={ref}
        onClick={handleClick}
        className={cn(
          'inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium border transition-colors cursor-pointer',
          pressed
            ? 'bg-[#E11D48]/15 text-[#E11D48] border-[#E11D48]/40'
            : 'border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5',
          className,
        )}
        {...props}
      />
    );
  },
);
Toggle.displayName = 'Toggle';
