import type { Meta, StoryObj } from '@storybook/react';

const COLOR_GROUPS = [
  {
    title: 'Brand Primary (Rose-Crimson)',
    items: [
      { name: 'Crimson', token: '--broadsage-crimson', hex: '#E11D48' },
      { name: 'Crimson Hover', token: '--broadsage-crimson-hover', hex: '#BE123C' },
      { name: 'Crimson Soft', token: '--broadsage-crimson-soft', hex: '#FB7185' },
    ],
  },
  {
    title: 'Brand Accent (Deep Nocturne)',
    items: [
      { name: 'Nocturne', token: '--broadsage-nocturne', hex: '#19122F' },
      { name: 'Nocturne Border', token: '--broadsage-nocturne-border', hex: '#2A204C' },
    ],
  },
  {
    title: 'Surfaces & Neutrals',
    items: [
      { name: 'Charcoal', token: '--broadsage-charcoal', hex: '#151515' },
      { name: 'Charcoal Surface', token: '--broadsage-charcoal-surface', hex: '#1C1C21' },
      { name: 'Slate', token: '--broadsage-slate', hex: '#A1A1AA' },
      { name: 'Alabaster', token: '--broadsage-alabaster', hex: '#FAFAFA' },
      { name: 'White', token: '--broadsage-white', hex: '#FFFFFF' },
    ],
  },
];

function ThemeDemoView() {
  return (
    <div className="space-y-10 max-w-5xl">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight">Broadsage Theme</h2>
        <p className="text-sm opacity-70">
          Live design tokens from <code className="font-mono">@broadsage/tokens</code>.
        </p>
      </div>

      {COLOR_GROUPS.map((group) => (
        <section key={group.title} className="space-y-3">
          <h3 className="text-sm font-mono uppercase tracking-wider opacity-70">
            {group.title}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {group.items.map((c) => (
              <div
                key={c.token}
                className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden bg-white dark:bg-[#1C1C21]"
              >
                <div className="h-16 w-full" style={{ backgroundColor: c.hex }} />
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

      <section className="space-y-3">
        <h3 className="text-sm font-mono uppercase tracking-wider opacity-70">
          Border Radius
        </h3>
        <div className="flex flex-wrap gap-4">
          {[
            { label: 'rounded-md', cls: 'rounded-md' },
            { label: 'rounded-lg', cls: 'rounded-lg' },
            { label: 'rounded-xl', cls: 'rounded-xl' },
            { label: 'rounded-2xl', cls: 'rounded-2xl' },
          ].map((r) => (
            <div
              key={r.label}
              className={`h-16 w-28 border border-black/15 dark:border-white/15 bg-white dark:bg-[#1C1C21] flex items-center justify-center text-xs font-mono ${r.cls}`}
            >
              {r.label}
            </div>
          ))}
        </div>
      </section>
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
