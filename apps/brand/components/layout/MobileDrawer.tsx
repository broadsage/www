'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import ThemeToggle from '@broadsage/ui/theme-toggle';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';
import { BRAND_STATUS_LABEL } from '@/config/brand';
import {
  Menu,
  X,
  ExternalLink,
  Compass,
  Layers,
  Palette,
  CheckCircle2,
} from 'lucide-react';

export const MobileDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        openButtonRef.current?.focus();
      }
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const navLinks = [
    { href: '#emblems', icon: Layers, label: 'Official Marks' },
    { href: '#colors', icon: Palette, label: 'Color Tokens & Code' },
    { href: '#governance', icon: CheckCircle2, label: 'Governance & Voice' },
    { href: '#about', icon: Compass, label: 'Press Kit & Mission' },
  ];

  return (
    <div className="md:hidden">
      <button
        ref={openButtonRef}
        onClick={() => setIsOpen(true)}
        className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground bg-card border border-border-strong outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring shadow-xs"
        aria-label="Open mobile navigation"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
      >
        <Menu className="w-6 h-6 text-foreground" />
      </button>

      {mounted &&
        createPortal(
          <>
            {isOpen && (
              <div
                className="fixed inset-0 z-50 bg-overlay backdrop-blur-md transition-opacity duration-300"
                onClick={() => setIsOpen(false)}
              />
            )}

            <div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs bg-background text-foreground border-l border-border shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${
                isOpen ? 'translate-x-0' : 'translate-x-full'
              }`}
            >
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            <BroadsageEmblem variant="horizontal-auto" cropped size={123} className="w-[123px] h-[27px]" />
            <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border-strong">
              {BRAND_STATUS_LABEL}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary-hover transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors font-medium text-sm group"
              >
                <Icon className="w-4 h-4 text-subtle-foreground group-hover:text-brand transition-colors" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="p-4 border-t border-border space-y-3 bg-surface">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-subtle-foreground">Appearance:</span>
            <ThemeToggle compact={false} />
          </div>

          <a
            href="https://github.com/broadsage"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs shadow-lg shadow-primary/20 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            GitHub Organization
          </a>
        </div>
      </div>
          </>,
          document.body
        )}
    </div>
  );
};

export default MobileDrawer;
