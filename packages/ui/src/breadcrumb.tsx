import * as React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center text-sm', className)}>
      <ol className="flex items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-40" />}
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  className="opacity-70 hover:opacity-100 hover:text-[#E11D48] transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <span className={isLast ? 'font-medium' : 'opacity-70'}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
