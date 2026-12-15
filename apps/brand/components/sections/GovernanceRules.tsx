import React from 'react';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';
import SectionHeader from '@/components/ui/SectionHeader';
import { brand } from '@broadsage/tokens/brand';
import { Check, X } from 'lucide-react';

// Intentionally clashing red/pink gradient used only to illustrate a "busy surface" misuse.
const CLASHING_SURFACE_EXAMPLE: React.CSSProperties = {
  backgroundImage: `linear-gradient(to right, ${brand.crimsonHover}, ${brand.crimsonSoft}, ${brand.crimson})`,
};

const WELL = 'dark h-36 sm:h-40 flex items-center justify-center relative p-3';
const BADGE = 'absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider';
const DO_BADGE = `${BADGE} bg-success/15 text-success-foreground border border-success/35`;
const DONT_BADGE = `${BADGE} bg-destructive/10 text-destructive border border-destructive/30`;
const ON_BRAND_BADGE = `${BADGE} bg-broadsage-charcoal/90 border border-broadsage-white/10`;
const HEADING = 'text-sm font-bold text-foreground';
const BODY = 'text-xs text-muted-foreground leading-relaxed';
const CODE_CHIP = 'text-[11px] font-mono px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border-strong';

type RuleCardProps = {
  title: string;
  description: React.ReactNode;
  children: React.ReactNode;
};

function RuleCard({ title, description, children }: RuleCardProps) {
  return (
    <div className="panel overflow-hidden flex flex-col justify-between">
      {children}
      <div className="p-3.5 sm:p-4 space-y-1 bg-card border-t border-border">
        <h4 className={HEADING}>{title}</h4>
        <p className={BODY}>{description}</p>
      </div>
    </div>
  );
}

const DoLabel = () => (
  <>
    <Check className="w-3 h-3" /> DO
  </>
);

const DontLabel = () => (
  <>
    <X className="w-3 h-3" /> DON'T
  </>
);

export default function GovernanceRules() {
  return (
<section id="governance" className="space-y-5 scroll-mt-24">
  <SectionHeader
    title="Brand Governance: Strict Do's & Don'ts"
    subtitle="Preserve visual integrity across all digital, print, and community applications"
    badge="Brand Governance"
  />

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {/* Pair 1: Proportions */}
    <RuleCard
      title="Use Official SVGs Without Modification"
      description="Always render the emblem using original vector assets with locked proportional scaling and verified geometry."
    >
      <div className={`${WELL} bg-broadsage-charcoal`}>
        <span className={DO_BADGE}><DoLabel /></span>
        <div className="w-20 h-20 sm:w-24 sm:h-24">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
    </RuleCard>

    <RuleCard
      title="Never Stretch or Distort Aspect Ratio"
      description="Do not skew, squash, or non-uniformly stretch the emblem. Scale with locked 1:1 aspect ratio at all times."
    >
      <div className={`${WELL} bg-broadsage-charcoal`}>
        <span className={DONT_BADGE}><DontLabel /></span>
        <div className="w-32 h-14 transform scale-y-50">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
    </RuleCard>

    {/* Pair 2: Wordmark & Typography */}
    <RuleCard
      title="Use Crisp Title-Case Master Lockups"
      description={
        <>
          Render <code className="text-ink">Broadsage</code> in Pure White ({brand.white}) on Obsidian Charcoal or Nocturne grounds, and in {brand.charcoal} on white surfaces.
        </>
      }
    >
      <div className={`${WELL} bg-broadsage-charcoal`}>
        <span className={DO_BADGE}><DoLabel /></span>
        <BroadsageEmblem variant="horizontal" cropped size={172} className="w-[172px] h-[38px]" />
      </div>
    </RuleCard>

    <RuleCard
      title="Never Recolor with Unapproved Tints"
      description="Do not recolor the mark with teal, neon green, orange gradients, or arbitrary CSS filters. Only approved brand tokens are authorized."
    >
      <div className={`${WELL} bg-broadsage-charcoal`}>
        <span className={DONT_BADGE}><DontLabel /></span>
        {/* The hue-rotate filter deliberately produces an off-brand tint to illustrate the misuse. */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 filter hue-rotate-180 saturate-150">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
    </RuleCard>

    {/* Pair 3: Background Contrast */}
    <RuleCard
      title="Ensure High Background Contrast"
      description={`Place Rose Crimson (${brand.crimson}) marks only on Obsidian Charcoal (${brand.charcoal}), Alabaster (${brand.alabaster}), or Pure White (${brand.white}) for WCAG compliance.`}
    >
      <div className={`${WELL} bg-broadsage-charcoal gap-2.5 flex-wrap`}>
        <span className={DO_BADGE}><DoLabel /></span>
        <span className="px-3 py-1.5 rounded-lg bg-broadsage-charcoal border border-border-strong text-xs text-broadsage-white font-semibold">
          Charcoal ({brand.charcoal})
        </span>
        <span className="px-3 py-1.5 rounded-lg bg-card border border-border-strong text-xs text-foreground font-semibold">
          Charcoal ({brand.charcoal})
        </span>
        <span className="px-3 py-1.5 rounded-lg bg-broadsage-white text-broadsage-charcoal font-bold text-xs">
          White ({brand.white})
        </span>
      </div>
    </RuleCard>

    <RuleCard
      title="Never Place on Busy or Clashing Surfaces"
      description="Never superimpose the mark over cluttered photography, competing red/pink gradients, or low-contrast textures."
    >
      <div className={WELL} style={CLASHING_SURFACE_EXAMPLE}>
        <span className={`${ON_BRAND_BADGE} text-destructive`}><DontLabel /></span>
        <div className="w-16 h-16 sm:w-20 sm:h-20 opacity-65">
          <BroadsageEmblem variant="mark" size="100%" />
        </div>
      </div>
    </RuleCard>

    {/* Pair 4: Solid Accent Grounds */}
    <RuleCard
      title="Use Monochrome White or Contained Badges on Crimson"
      description={`On solid Rose Crimson (${brand.crimson}) surfaces, render the lockup inside a Pure White badge or use Monochrome White (${brand.white}).`}
    >
      <div className={`${WELL} bg-broadsage-crimson`}>
        <span className={`${ON_BRAND_BADGE} text-success-foreground shadow`}><DoLabel /></span>
        <div className="light px-4 py-2 rounded-xl bg-broadsage-white text-broadsage-charcoal flex items-center gap-2 shadow-xl border border-border">
          <BroadsageEmblem variant="horizontal-light" cropped size={115} className="w-[115px] h-[25px]" />
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-secondary text-broadsage-charcoal font-bold border border-border">CONTAINED</span>
        </div>
      </div>
    </RuleCard>

    <RuleCard
      title="Never Use Crimson Mark on Crimson Ground"
      description={`Never place the standard Rose Crimson (${brand.crimson}) folded “b” mark directly on solid crimson backgrounds without white or dark separation.`}
    >
      <div className={`${WELL} bg-broadsage-crimson`}>
        <span className={`${ON_BRAND_BADGE} text-destructive shadow`}><DontLabel /></span>
        <div className="px-4 py-2 rounded-xl bg-broadsage-crimson-soft/40 border border-broadsage-crimson-soft/40 flex items-center gap-2">
          <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-broadsage-crimson-soft/70">Broadsage</span>
          <span className="text-[9px] font-mono text-broadsage-white bg-broadsage-crimson-hover/80 px-1.5 py-0.5 rounded font-bold">ZERO CONTRAST</span>
        </div>
      </div>
    </RuleCard>
  </div>

  {/* Trademark, Forks & Attribution Policy */}
  <div className="panel p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
    <div className="space-y-1.5">
      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand block">
        Trademark &amp; Forking Policy
      </span>
      <h4 className={HEADING}>
        Forks &amp; Derivatives
      </h4>
      <p className={BODY}>
        While Broadsage’s underlying software is open source, downstream builds, forks, or third-party hosted derivatives may not use the <strong className="text-foreground">Broadsage</strong> name or <strong className="text-foreground">Rose Crimson “b”</strong> mark without a commercial agreement. Factual references (e.g., <em>“forked from Broadsage”</em>) are permitted when they do not imply official endorsement.
      </p>
    </div>

    <div className="space-y-1.5">
      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-subtle-foreground block">
        Ecosystem Attribution
      </span>
      <h4 className={HEADING}>
        Approved “Powered By” Wording
      </h4>
      <p className={BODY}>
        Community members and vendors building on Broadsage’s open-source stack should use plain text or a neutral monochrome badge with approved phrasing—reserving the Rose Crimson “b” mark for official Broadsage distributions:
      </p>
      <div className="flex flex-wrap gap-2 pt-1">
        <code className={CODE_CHIP}>
          Built with Broadsage Engineering
        </code>
        <code className={CODE_CHIP}>
          Powered by Broadsage
        </code>
      </div>
    </div>
  </div>
</section>
  );
}
