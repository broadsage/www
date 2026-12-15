'use client';

import React from 'react';
import MobileDrawer from './MobileDrawer';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';
import ThemeToggle from '@broadsage/ui/theme-toggle';
import { BRAND_STATUS_LABEL } from '@/config/brand';

export default function Header() {
  return (
<header className="dark sticky top-0 z-40 bg-broadsage-charcoal text-foreground border-b border-border px-4 sm:px-6 lg:px-8 py-2.5 transition-all">
  <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
    {/* Brand Logo Lockup (always-dark header scope) */}
    <a
      href="#"
      onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); e.currentTarget.blur(); }}
      className="inline-flex items-center gap-3 group outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xl py-1 transition-all select-none"
      aria-label="Broadsage Brand Guidelines - Back to Top"
    >
      <span className="flex-shrink-0 group-hover:scale-[1.02] transition-transform">
        <BroadsageEmblem variant="horizontal" cropped size={144} className="w-[144px] h-[31px]" />
      </span>
      <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        {BRAND_STATUS_LABEL}
      </span>
    </a>

    {/* Desktop Navigation Links */}
    <nav id="desktop-nav" className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-semibold text-muted-foreground">
      <a href="#emblems" data-nav-link className="py-1 border-b-2 border-transparent hover:text-foreground transition-all">Official Marks</a>
      <a href="#colors" data-nav-link className="py-1 border-b-2 border-transparent hover:text-foreground transition-all">Color Tokens</a>
      <a href="#governance" data-nav-link className="py-1 border-b-2 border-transparent hover:text-foreground transition-all">Governance &amp; Voice</a>
      <a href="#about" data-nav-link className="py-1 border-b-2 border-transparent hover:text-foreground transition-all">Press &amp; Mission</a>
    </nav>

    {/* Header Actions */}
    <div className="flex items-center gap-2 sm:gap-2.5">
      <ThemeToggle />

      <a
        href="https://github.com/broadsage"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary-hover text-secondary-foreground text-xs font-semibold border border-border transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
          <path d="M9 18c-4.51 2-5-2-7-2"></path>
        </svg>
        <span>GitHub</span>
      </a>

      <MobileDrawer />
    </div>
  </div>
</header>


  );
}
