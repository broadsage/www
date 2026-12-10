import * as React from 'react';
import { cn } from './lib/utils';

export interface AppShellProps {
  header?: React.ReactNode;
  sidebar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function AppShell({
  header,
  sidebar,
  children,
  className,
}: AppShellProps) {
  return (
    <div className={cn('min-h-screen flex flex-col', className)}>
      {header && (
        <header className="sticky top-0 z-40 border-b border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#151515]/80 backdrop-blur-md">
          {header}
        </header>
      )}
      <div className="flex flex-1">
        {sidebar && (
          <aside className="hidden md:block w-64 shrink-0 border-r border-black/10 dark:border-white/10 p-4">
            {sidebar}
          </aside>
        )}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
