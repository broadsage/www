'use client';

import { ChevronDown, Search, User } from 'lucide-react';
import { BroadsageEmblem, ThemeToggle } from '@broadsage/ui';

const PRIMARY_NAV = [
  { label: 'AI', href: '/features', hasMenu: true },
  { label: 'Hybrid cloud', href: '/features', hasMenu: true },
  { label: 'Products', href: '/features', hasMenu: true },
  { label: 'Pricing', href: '/pricing', hasMenu: false },
  { label: 'Learn', href: '/features', hasMenu: true },
  { label: 'Partners', href: '/contact', hasMenu: false },
];

export default function Header() {
  return (
    <header className="dark sticky top-0 z-40 bg-[#151515] text-zinc-100 border-b border-zinc-800 px-4 sm:px-6 lg:px-8 h-16 flex items-center preserve-dark">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center shrink-0">
            <BroadsageEmblem
              variant="horizontal"
              cropped
              size={144}
              className="w-[144px] h-[31px]"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-zinc-300">
            {PRIMARY_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <span>{item.label}</span>
                {item.hasMenu && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-5 text-[13px] font-medium text-zinc-300">
          <div className="hidden md:flex items-center gap-5">
            <a href="/features" className="hover:text-white transition-colors">
              Console
            </a>
            <a href="/features" className="hover:text-white transition-colors">
              Docs
            </a>
            <a href="/contact" className="hover:text-white transition-colors">
              Support
            </a>
          </div>

          <div className="flex items-center gap-3 pl-2 border-l border-zinc-800">
            <a
              href="/features"
              aria-label="Search"
              className="p-1.5 rounded-md hover:bg-zinc-800 transition-colors"
            >
              <Search className="h-4 w-4" />
            </a>
            <ThemeToggle />
            <a
              href="/contact"
              aria-label="Account"
              className="relative p-1.5 rounded-md hover:bg-zinc-800 transition-colors"
            >
              <User className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
