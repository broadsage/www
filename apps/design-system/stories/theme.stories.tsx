import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@broadsage/ui/button';
import { Collapsible } from '@broadsage/ui/collapsible';

const COLOR_GROUPS = [
  {
    title: 'Broadsage Brand Colors',
    items: [
      { name: 'Rose-Crimson (Primary)', token: '--broadsage-crimson', hex: '#E11D48' },
      { name: 'Charcoal (Neutral)', token: '--broadsage-charcoal', hex: '#151515' },
    ],
  },
  {
    title: 'Light Surfaces',
    items: [
      { name: 'Alabaster', token: '--broadsage-alabaster', hex: '#FAFAFA' },
      { name: 'White', token: '--broadsage-white', hex: '#FFFFFF' },
    ],
  },
];

const RICH_COLORS = [
  { name: 'primary', main: '#E11D48', mainText: '#FFFFFF', shade: '#BE123C', transparent: 'rgba(225, 29, 72, 0.14)', borderText: '#E11D48' },
  { name: 'secondary', main: '#F4F4F5', mainText: '#151515', shade: '#E4E4E7', transparent: 'rgba(113, 113, 122, 0.12)', borderText: '#52525B' },
  { name: 'accent', main: '#7C3AED', mainText: '#FFFFFF', shade: '#6D28D9', transparent: 'rgba(124, 58, 237, 0.14)', borderText: '#7C3AED' },
  { name: 'success', main: '#10B981', mainText: '#FFFFFF', shade: '#059669', transparent: 'rgba(16, 185, 129, 0.14)', borderText: '#059669' },
  { name: 'error', main: '#e0226e', mainText: '#FFFFFF', shade: '#b31b58', transparent: 'rgba(224, 34, 110, 0.14)', borderText: '#e0226e' },
  { name: 'warning', main: '#F59E0B', mainText: '#151515', shade: '#D97706', transparent: 'rgba(245, 158, 11, 0.14)', borderText: '#B45309' },
  { name: 'info', main: '#3B82F6', mainText: '#FFFFFF', shade: '#2563EB', transparent: 'rgba(59, 130, 246, 0.14)', borderText: '#2563EB' },
];

const COLOR_SCALES = [
  { name: 'crimson', shades: ['#FDA4AF', '#FB7185', '#E11D48', '#BE123C', '#881337'] },
  { name: 'nocturne', shades: ['#A5B4FC', '#818CF8', '#4F46E5', '#2A204C', '#19122F'] },
  { name: 'amber', shades: ['#FDE68A', '#FCD34D', '#F59E0B', '#D97706', '#92400E'] },
  { name: 'emerald', shades: ['#A7F3D0', '#6EE7B7', '#10B981', '#059669', '#065F46'] },
  { name: 'azure', shades: ['#93C5FD', '#60A5FA', '#3B82F6', '#2563EB', '#1E40AF'] },
  { name: 'violet', shades: ['#DDD6FE', '#C4B5FD', '#8B5CF6', '#6D28D9', '#4C1D95'] },
];

const SPACING_SCALE = [
  { name: '1 (4px)', px: 4 },
  { name: '2 (8px)', px: 8 },
  { name: '3 (12px)', px: 12 },
  { name: '4 (16px)', px: 16 },
  { name: '6 (24px)', px: 24 },
  { name: '8 (32px)', px: 32 },
  { name: '12 (48px)', px: 48 },
  { name: '16 (64px)', px: 64 },
];

function ThemeDemoView() {
  return (
    <div className="space-y-12 max-w-5xl pb-12">
      <div className="space-y-1 border-b border-black/10 dark:border-white/10 pb-6">
        <h1 className="text-3xl font-bold tracking-tight">Broadsage Theme Demo</h1>
        <p className="text-sm opacity-70">
          Complete visual reference of <code className="font-mono">@broadsage/tokens</code> — colors, typography, spacing, radii, and elevation.
        </p>
      </div>

      {/* Colors */}
      <Collapsible title="Colors" defaultOpen>
        <div className="space-y-8">
        {COLOR_GROUPS.map((group) => (
          <section key={group.title} className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider opacity-60">
              {group.title}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {group.items.map((c) => (
                <div
                  key={c.name}
                  className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden bg-white dark:bg-[#1C1C21]"
                >
                  <div className="h-14 w-full" style={{ backgroundColor: c.hex }} />
                  <div className="p-3 space-y-0.5">
                    <div className="text-sm font-medium">{c.name}</div>
                    <div className="text-xs font-mono opacity-60">{c.hex}</div>
                    <div className="text-[11px] font-mono opacity-50 truncate">{c.token}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
        </div>
      </Collapsible>

      {/* Rich Colors Matrix */}
      <Collapsible title="Rich Colors" defaultOpen>
        <div className="overflow-x-auto">
          <div className="min-w-[680px] space-y-2.5">
            <div className="grid grid-cols-5 gap-3 text-xs font-mono opacity-60 pb-1 text-center">
              <div className="text-left">name</div>
              <div>main</div>
              <div>shade (hover)</div>
              <div>transparent</div>
              <div>border &amp; text</div>
            </div>
            {RICH_COLORS.map((row) => (
              <div key={row.name} className="grid grid-cols-5 gap-3 items-center text-xs font-mono">
                <div className="text-sm font-sans font-medium">{row.name}</div>
                <div className="h-9 rounded-md flex items-center justify-center font-medium" style={{ backgroundColor: row.main, color: row.mainText }}>
                  {row.main}
                </div>
                <div className="h-9 rounded-md flex items-center justify-center font-medium text-white" style={{ backgroundColor: row.shade }}>
                  {row.shade}
                </div>
                <div className="h-9 rounded-md flex items-center justify-center" style={{ backgroundColor: row.transparent }}>
                  {row.transparent}
                </div>
                <div className="h-9 rounded-md flex items-center justify-center border font-medium" style={{ borderColor: row.borderText, color: row.borderText }}>
                  {row.borderText}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Collapsible>

      {/* Color Scales */}
      <Collapsible title="Color Scales" defaultOpen>
        <div className="overflow-x-auto">
          <div className="min-w-[680px] space-y-2.5">
            <div className="grid grid-cols-6 gap-3 text-xs font-mono opacity-60 pb-1 text-center">
              <div className="text-left">name</div>
              <div>super-light</div>
              <div>light</div>
              <div>primary</div>
              <div>semi-dark</div>
              <div>dark</div>
            </div>
            {COLOR_SCALES.map((row) => (
              <div key={row.name} className="grid grid-cols-6 gap-3 items-center text-xs font-mono">
                <div className="text-sm font-sans font-medium">{row.name}</div>
                {row.shades.map((hex, i) => (
                  <div
                    key={hex}
                    className="h-9 rounded-md flex items-center justify-center font-medium"
                    style={{
                      backgroundColor: hex,
                      color: i < 2 ? '#151515' : '#FFFFFF',
                    }}
                  >
                    {hex}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Collapsible>

      {/* Palettes */}
      <Collapsible title="Palettes" defaultOpen>
        <div className="space-y-3">
          <div className="flex h-8 w-full overflow-hidden rounded-md">
            {COLOR_SCALES.flatMap((h) => h.shades).map((hex) => (
              <div key={hex} className="flex-1 h-full" style={{ backgroundColor: hex }} title={hex} />
            ))}
          </div>
          {[
            'linear-gradient(90deg, #10B981 0%, #F59E0B 50%, #E11D48 100%)',
            'linear-gradient(90deg, #19122F 0%, #FCD34D 50%, #E11D48 100%)',
            'linear-gradient(90deg, #FDE68A 0%, #F59E0B 50%, #BE123C 100%)',
            'linear-gradient(90deg, #3B82F6 0%, #8B5CF6 50%, #E11D48 100%)',
            'linear-gradient(90deg, #19122F 0%, #4F46E5 50%, #E11D48 100%)',
          ].map((grad, idx) => (
            <div key={idx} className="h-8 w-full rounded-md" style={{ background: grad }} />
          ))}
        </div>
      </Collapsible>

      {/* Typography */}
      <Collapsible title="Typography" defaultOpen>
        <div className="space-y-4">
          <div className="text-3xl font-bold tracking-tight">Heading 1 — Plus Jakarta Sans</div>
          <div className="text-2xl font-semibold tracking-tight">Heading 2 — Plus Jakarta Sans</div>
          <div className="text-lg font-semibold tracking-tight">Heading 3 — Plus Jakarta Sans</div>
          <div className="text-sm leading-relaxed">Body — Inter regular text for UI and documentation.</div>
          <div className="text-xs font-mono uppercase tracking-wider opacity-70">Mono — JetBrains Mono</div>
        </div>
      </Collapsible>

      {/* Spacing */}
      <Collapsible title="Spacing Scale" defaultOpen>
        <div className="space-y-3">
          {SPACING_SCALE.map((s) => (
            <div key={s.name} className="flex items-center gap-4">
              <span className="w-24 text-xs font-mono opacity-70">{s.name}</span>
              <div className="h-3 rounded bg-[#E11D48]" style={{ width: `${s.px * 2}px` }} />
            </div>
          ))}
        </div>
      </Collapsible>

      {/* Border Radius & Elevation */}
      <Collapsible title="Border Radius & Elevation" defaultOpen>
        <div className="flex flex-wrap gap-4">
          {[
            { label: 'rounded-md', cls: 'rounded-md shadow-sm' },
            { label: 'rounded-lg', cls: 'rounded-lg shadow-md' },
            { label: 'rounded-xl', cls: 'rounded-xl shadow-lg' },
            { label: 'rounded-2xl', cls: 'rounded-2xl shadow-xl' },
          ].map((r) => (
            <div
              key={r.label}
              className={`h-20 w-32 border border-black/10 dark:border-white/15 bg-white dark:bg-[#1C1C21] flex items-center justify-center text-xs font-mono ${r.cls}`}
            >
              {r.label}
            </div>
          ))}
        </div>
      </Collapsible>

      {/* Shadows */}
      <Collapsible title="Shadows" defaultOpen>
        <div className="flex flex-wrap gap-4">
          {[
            { label: 'z1', cls: 'shadow-sm' },
            { label: 'z2', cls: 'shadow-md' },
            { label: 'z3', cls: 'shadow-xl' },
          ].map((s) => (
            <div
              key={s.label}
              className={`h-14 w-14 rounded-lg border border-black/5 dark:border-white/10 bg-white dark:bg-[#151515] flex items-center justify-center text-xs font-mono ${s.cls}`}
            >
              {s.label}
            </div>
          ))}
        </div>
      </Collapsible>

      {/* Buttons */}
      <Collapsible title="Buttons" defaultOpen>
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">primary</Button>
            <Button variant="secondary">secondary</Button>
            <Button className="bg-[#7C3AED] text-white hover:bg-[#6D28D9]">accent</Button>
            <Button className="bg-[#e0226e] text-white hover:bg-[#b31b58]">destructive</Button>
            <Button className="bg-[#10B981] text-white hover:bg-[#059669]">success</Button>
            <Button variant="primary" disabled>disabled</Button>
          </div>
          <div className="rounded-xl border border-black/10 dark:border-white/10 p-5 bg-[#FAFAFA] dark:bg-[#151515] space-y-3">
            <div className="text-xs font-medium opacity-70">Button inside card</div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">primary</Button>
              <Button variant="secondary">secondary</Button>
              <Button className="bg-[#7C3AED] text-white hover:bg-[#6D28D9]">accent</Button>
              <Button className="bg-[#e0226e] text-white hover:bg-[#b31b58]">destructive</Button>
              <Button className="bg-[#10B981] text-white hover:bg-[#059669]">success</Button>
              <Button variant="primary" disabled>disabled</Button>
            </div>
          </div>
        </div>
      </Collapsible>
    </div>
  );
}

const meta: Meta = {
  title: 'Foundations/Theme',
  component: ThemeDemoView,
};

export default meta;
type Story = StoryObj;

export const ThemeDemo: Story = {};
