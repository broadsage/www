import * as React from 'react';
import { cn } from './lib/utils';

export type SliderProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, ...props }, ref) => (
    <input
      type="range"
      ref={ref}
      className={cn(
        'w-full h-2 rounded-lg appearance-none cursor-pointer bg-black/10 dark:bg-white/15 accent-[#E11D48]',
        className,
      )}
      {...props}
    />
  ),
);
Slider.displayName = 'Slider';
