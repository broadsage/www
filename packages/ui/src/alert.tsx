import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { cn } from './lib/utils';

const alertVariants = cva(
  'relative w-full rounded-xl border p-4 text-sm flex gap-3 items-start',
  {
    variants: {
      variant: {
        info: 'bg-[#19122F]/5 dark:bg-[#19122F]/60 border-[#2A204C]/25 dark:border-[#2A204C] text-current',
        success:
          'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
        warning:
          'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300',
        error:
          'bg-[#E11D48]/10 border-[#E11D48]/30 text-[#BE123C] dark:text-[#FB7185]',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  },
);

const ICONS = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
} as const;

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
}

export function Alert({
  className,
  variant = 'info',
  title,
  children,
  ...props
}: AlertProps) {
  const Icon = ICONS[variant ?? 'info'];
  return (
    <div
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      <Icon className="h-4 w-4 mt-0.5 shrink-0" />
      <div className="space-y-1">
        {title && <h5 className="font-semibold leading-none">{title}</h5>}
        <div className="opacity-90 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
