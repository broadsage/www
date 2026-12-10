import * as React from 'react';
import { cn } from './lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  href?: string;
}

export function Card({
  className,
  title,
  href,
  children,
  ...props
}: CardProps) {
  const baseClasses = cn(
    'rounded-2xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#1C1C21]/85 backdrop-blur-md shadow-sm transition-colors',
    href && 'block hover:border-[#E11D48]/50',
    className,
  );

  if (href) {
    return (
      <a
        className={baseClasses}
        href={href}
        rel="noopener noreferrer"
        target="_blank"
      >
        {title && (
          <h2 className="text-lg font-semibold tracking-tight mb-1">
            {title} <span className="text-[#E11D48]">-&gt;</span>
          </h2>
        )}
        <div className="text-sm opacity-80">{children}</div>
      </a>
    );
  }

  return (
    <div className={baseClasses} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-lg font-semibold leading-none tracking-tight', className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm opacity-70', className)} {...props} />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pt-0', className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex items-center p-6 pt-0', className)} {...props} />
  );
}
