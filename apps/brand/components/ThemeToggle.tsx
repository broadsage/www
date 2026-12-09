'use client';

import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export interface ThemeToggleProps {
  className?: string;
  compact?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', compact = false }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const syncTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'dark' : 'light');
    };

    syncTheme();

    const handleThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ theme: 'dark' | 'light' }>;
      if (customEvent.detail?.theme) {
        setTheme(customEvent.detail.theme);
      }
    };

    window.addEventListener('broadsage-theme-change', handleThemeChange);
    document.addEventListener('astro:page-load', syncTheme);
    document.addEventListener('astro:after-swap', syncTheme);

    return () => {
      window.removeEventListener('broadsage-theme-change', handleThemeChange);
      document.removeEventListener('astro:page-load', syncTheme);
      document.removeEventListener('astro:after-swap', syncTheme);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);

    if (nextTheme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }

    try {
      localStorage.setItem('broadsage_theme_v2', nextTheme);
    } catch (e) {}

    window.dispatchEvent(
      new CustomEvent('broadsage-theme-change', { detail: { theme: nextTheme } })
    );
  };

  if (!mounted) {
    return (
      <div
        className={`w-9 h-9 rounded-lg bg-zinc-800/80 border border-zinc-700/80 animate-pulse ${className}`}
      />
    );
  }

  const isLight = theme === 'light';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 active:scale-95 shadow-sm outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]/50 ${
        isLight
          ? 'bg-zinc-100 hover:bg-zinc-200 text-[#151515] border-zinc-300'
          : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-800'
      } ${className}`}
      title={isLight ? 'Switch to Obsidian Dark Mode (Default)' : 'Switch to Pure White Light Mode'}
      aria-label={isLight ? 'Switch to Obsidian dark mode' : 'Switch to light mode'}
    >
      {isLight ? (
        <>
          <Moon className="w-4 h-4 text-[#151515] transition-transform duration-300" />
          {!compact && <span className="font-mono text-[11px] font-bold text-[#151515]">Dark Mode</span>}
        </>
      ) : (
        <>
          <Sun className="w-4 h-4 text-zinc-300 transition-transform duration-300" />
          {!compact && <span className="font-mono text-[11px] font-bold text-zinc-200">Light Mode</span>}
        </>
      )}
    </button>
  );
};

export default ThemeToggle;

