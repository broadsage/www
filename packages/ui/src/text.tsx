import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/utils';

const textVariants = cva('', {
  variants: {
    variant: {
      h1: 'text-3xl sm:text-4xl font-bold tracking-tight',
      h2: 'text-2xl font-semibold tracking-tight',
      h3: 'text-lg font-semibold tracking-tight',
      body: 'text-sm leading-relaxed',
      muted: 'text-sm opacity-70 leading-relaxed',
      mono: 'text-xs font-mono tracking-wider uppercase opacity-75',
    },
  },
  defaultVariants: {
    variant: 'body',
  },
});

export interface TextProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof textVariants> {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

export function Text({
  as: Component = 'p',
  variant,
  className,
  ...props
}: TextProps) {
  return (
    <Component className={cn(textVariants({ variant }), className)} {...props} />
  );
}
