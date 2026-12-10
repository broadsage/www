import * as React from 'react';
import { cn } from './lib/utils';
import { Label } from './label';

export interface FieldProps {
  label?: string;
  htmlFor?: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Field({
  label,
  htmlFor,
  description,
  error,
  required,
  children,
  className,
}: FieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <Label htmlFor={htmlFor}>
          {label}
          {required && <span className="text-[#E11D48] ml-1">*</span>}
        </Label>
      )}
      {children}
      {description && !error && (
        <p className="text-xs opacity-60">{description}</p>
      )}
      {error && (
        <p role="alert" className="text-xs font-medium text-[#E11D48]">
          {error}
        </p>
      )}
    </div>
  );
}
