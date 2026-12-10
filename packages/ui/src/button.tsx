'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-[#E11D48] text-white shadow-sm shadow-[#E11D48]/25 hover:bg-[#BE123C] active:scale-[0.98]',
        secondary:
          'bg-[#F4F4F5] text-[#151515] border border-black/10 hover:bg-[#E4E4E7] dark:bg-[#27272A] dark:text-white dark:border-white/10 dark:hover:bg-[#3F3F46]',
        outline:
          'border border-black/15 dark:border-white/15 bg-transparent hover:bg-black/5 dark:hover:bg-white/5',
        ghost:
          'bg-transparent hover:bg-black/5 dark:hover:bg-white/10',
        link: 'text-[#E11D48] underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 py-2',
        lg: 'h-11 px-6 text-base',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  appName?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, appName, onClick, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        onClick={(e) => {
          if (appName && !onClick) {
            alert(`Hello from your ${appName} app!`);
          }
          onClick?.(e);
        }}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { buttonVariants };
