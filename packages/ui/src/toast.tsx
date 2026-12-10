import * as React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { cn } from './lib/utils';

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'error';
}

export function Toast({
  title,
  description,
  variant = 'default',
  className,
  ...props
}: ToastProps) {
  const Icon =
    variant === 'success' ? CheckCircle2 : variant === 'error' ? AlertCircle : Info;

  return (
    <div
      role="status"
      className={cn(
        'flex items-start gap-3 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1C1C21] text-[#151515] dark:text-white p-4 shadow-lg max-w-sm',
        variant === 'error' && 'border-[#E11D48]/40',
        className,
      )}
      {...props}
    >
      <Icon
        className={cn(
          'h-5 w-5 mt-0.5 shrink-0',
          variant === 'success' && 'text-emerald-500',
          variant === 'error' && 'text-[#E11D48]',
          variant === 'default' && 'text-[#E11D48]',
        )}
      />
      <div className="space-y-0.5">
        <p className="text-sm font-semibold">{title}</p>
        {description && <p className="text-xs opacity-70">{description}</p>}
      </div>
    </div>
  );
}
