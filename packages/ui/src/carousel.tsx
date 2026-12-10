'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';

export interface CarouselProps {
  items: React.ReactNode[];
  className?: string;
}

export function Carousel({ items, className }: CarouselProps) {
  const [index, setIndex] = React.useState(0);
  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <div className={cn('relative w-full max-w-lg', className)}>
      <div className="overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
        <div className="p-6 min-h-[140px] flex items-center justify-center">
          {items[index]}
        </div>
      </div>
      <div className="flex items-center justify-between mt-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="h-8 w-8 rounded-full border border-black/10 dark:border-white/15 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-1.5">
          {items.map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === index ? 'w-5 bg-[#E11D48]' : 'w-1.5 bg-black/20 dark:bg-white/20',
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="h-8 w-8 rounded-full border border-black/10 dark:border-white/15 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
