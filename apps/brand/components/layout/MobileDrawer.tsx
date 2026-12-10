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
        className="p-2.5 rounded-lg dark:text-zinc-300 text-zinc-700 hover:text-[#151515] dark:hover:text-white dark:bg-zinc-900 bg-white border dark:border-zinc-800 border-zinc-300 outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] shadow-xs"
        aria-label="Open mobile navigation"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
      >
        <Menu className="w-6 h-6 dark:text-zinc-200 text-[#151515]" />
      </button>

      {mounted &&
        createPortal(
          <>
            {isOpen && (
              <div
                className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md transition-opacity duration-300"
                onClick={() => setIsOpen(false)}
              />
            )}

            <div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs dark:bg-[#151515] bg-white border-l dark:border-zinc-800 border-zinc-200 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${
                isOpen ? 'translate-x-0' : 'translate-x-full'
              }`}
            >
        <div className="p-4 border-b dark:border-zinc-800 border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            <BroadsageEmblem variant="horizontal-auto" cropped size={123} className="w-[123px] h-[27px]" />
            <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full dark:bg-zinc-900 bg-zinc-100 dark:text-zinc-300 text-zinc-700 border dark:border-zinc-800 border-zinc-300">
              {BRAND_STATUS_LABEL}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 text-zinc-600 hover:text-[#151515] hover:bg-zinc-200 transition-colors"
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
                className="flex items-center gap-3 px-3 py-3 rounded-lg dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-900 text-zinc-700 hover:text-[#151515] hover:bg-zinc-100 transition-colors font-medium text-sm group"
              >
                <Icon className="w-4 h-4 text-zinc-500 group-hover:text-[#E11D48] transition-colors" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="p-4 border-t dark:border-zinc-800 border-zinc-200 space-y-3 dark:bg-zinc-950/60 bg-zinc-50">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-500">Appearance:</span>
            <ThemeToggle compact={false} />
          </div>

          <a
            href="https://github.com/broadsage"
            target="_blank"
            rel="noopener noreferrer"
            className="preserve-white w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-xs shadow-lg shadow-rose-950/25 transition-all"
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
