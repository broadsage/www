import React from 'react';
interface Props {
  title: string;
  subtitle: string;
  badge?: string;
  number?: string;
  badgeClass?: string;
  className?: string;
}

export default function SectionHeader({ number, badge, title, subtitle, badgeClass = '', className = '' }: Props) {
  const displayBadge = badge ?? number;
  return (
<div className={`flex items-end justify-between border-b dark:border-zinc-800 border-zinc-200 pb-3 sm:pb-3.5 flex-wrap gap-2.5 ${className}`}>
  <div className="flex items-start gap-3">
    <span className="w-1 h-6 sm:h-7 rounded-full bg-[#E11D48] mt-0.5 flex-shrink-0" aria-hidden="true" />
    <div className="space-y-1">
      <h2 className="text-xl sm:text-2xl font-extrabold dark:text-white text-[#151515] tracking-tight">
        {title}
      </h2>
      <p className="text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
        {subtitle}
      </p>
    </div>
  </div>
  <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-md border shadow-2xs ${badgeClass}`}>
    <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]" />
    {displayBadge}
  </span>
</div>
  );
}
