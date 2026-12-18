import { ExternalLink } from 'lucide-react';
import { Button } from '@broadsage/ui/button';

export default function AssetStudio() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Row 1: Horizontal */}
      <div className="h-44 rounded-xl border border-border bg-[#FFFFFF] overflow-hidden flex items-center justify-center">
        <img
          src="/logos/matrix/1.svg"
          alt="Broadsage Horizontal Light"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="h-44 rounded-xl border border-zinc-800 bg-[#151515] overflow-hidden flex items-center justify-center">
        <img
          src="/logos/matrix/2.svg"
          alt="Broadsage Horizontal Dark"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="h-44 rounded-xl border border-[#BE123C] bg-[#E11D48] overflow-hidden flex items-center justify-center">
        <img
          src="/logos/matrix/3.svg"
          alt="Broadsage Horizontal Crimson"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Row 2: Mark Only */}
      <div className="h-44 rounded-xl border border-border bg-[#FFFFFF] overflow-hidden flex items-center justify-center">
        <img
          src="/logos/matrix/4.svg"
          alt="Broadsage Mark Light"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="h-44 rounded-xl border border-zinc-800 bg-[#151515] overflow-hidden flex items-center justify-center">
        <img
          src="/logos/matrix/5.svg"
          alt="Broadsage Mark Dark"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="h-44 rounded-xl border border-[#BE123C] bg-[#E11D48] overflow-hidden flex items-center justify-center">
        <img
          src="/logos/matrix/6.svg"
          alt="Broadsage Mark Crimson"
          className="w-full h-full object-contain"
        />
      </div>
    </div>

    <div>
      <Button asChild>
        <a
          href="https://brandfetch.com/broadsage.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Download Brand Assets</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </Button>
    </div>
    </div>
  );
}
