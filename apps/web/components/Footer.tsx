import { ArrowUp } from 'lucide-react';
import { BroadsageEmblem } from '@broadsage/ui';

export default function Footer() {
  return (
    <footer className="dark mt-16 border-t border-zinc-800 bg-[#151515] pt-10 pb-8 px-4 sm:px-6 lg:px-8 text-xs text-zinc-400 transition-colors preserve-dark">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <BroadsageEmblem variant="horizontal" cropped size={144} className="w-[144px] h-[31px]" />
            <p className="max-w-sm leading-relaxed text-zinc-400">
              Broad Vision, Sage Guidance, Open to Everyone. Enterprise open-source software,
              managed cloud platforms, and agentic engineering tools.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-200 font-semibold">
              Platform
            </h4>
            <ul className="space-y-2">
              <li><a href="#pillars" className="hover:text-white transition-colors">Agentic Tools</a></li>
              <li><a href="#pillars" className="hover:text-white transition-colors">Managed Cloud</a></li>
              <li><a href="#workflow" className="hover:text-white transition-colors">Workflows</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Enterprise FAQ</a></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-200 font-semibold">
              Ecosystem
            </h4>
            <ul className="space-y-2">
              <li><a href="https://brand.broadsage.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Brand Guidelines</a></li>
              <li><a href="https://design.broadsage.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Design System</a></li>
              <li><a href="https://github.com/broadsage" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]" />
            <span>© {new Date().getFullYear()} Broadsage. Open to Everyone.</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white transition-colors text-[11px] font-semibold"
            >
              <span>Next.js</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white transition-colors text-[11px] font-semibold"
            >
              <ArrowUp className="w-3 h-3" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
