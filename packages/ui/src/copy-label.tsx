'use client';

import React from 'react';
import { Check, Copy } from 'lucide-react';

export interface CopyLabelProps {
  copied: boolean;
  label: string;
  copiedLabel?: string;
  iconClassName?: string;
}

/** Reusable copy/copied status label for interactive action buttons. */
export const CopyLabel: React.FC<CopyLabelProps> = ({
  copied,
  label,
  copiedLabel = 'Copied!',
  iconClassName = 'w-3.5 h-3.5 dark:text-zinc-400 text-zinc-600',
}) => {
  if (copied) {
    return (
      <>
        <Check className="w-3.5 h-3.5 text-emerald-400" />
        <span className="text-emerald-400 font-bold">{copiedLabel}</span>
      </>
    );
  }
  return (
    <>
      <Copy className={iconClassName} />
      <span>{label}</span>
    </>
  );
};

export default CopyLabel;
