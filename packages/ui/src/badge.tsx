import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-mono font-medium transition-colors',
  {
    variants: {
      variant: {
        default:
          'bg-black/5 dark:bg-white/10 text-current border border-black/10 dark:border-white/10',
        crimson:
          'bg-[#E11D48]/15 text-[#E11D48] border border-[#E11D48]/30',
        nocturne:
          'bg-[#19122F] text-[#FB7185] border border-[#2A204C]',
        outline:
          'border border-black/20 dark:border-white/20 text-current',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { badgeVariants };
