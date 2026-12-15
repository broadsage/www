import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { brand } from '@broadsage/tokens/brand';
import { Button } from '@broadsage/ui/button';
import { Collapsible } from '@broadsage/ui/collapsible';

type BrandKey = keyof typeof brand;

const toKebab = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

const BRAND_CONSTANTS = (Object.keys(brand) as BrandKey[]).map((key) => ({
  key,
  value: brand[key],
  cssVar: `--broadsage-${toKebab(key)}`,
}));

type SemanticRole = { token: string; on?: string; note: string };

const SEMANTIC_ROLES: SemanticRole[] = [
  { token: 'background', on: 'foreground', note: 'Page ground (warm signature canvas)' },
  { token: 'foreground', on: 'background', note: 'Main text' },
  { token: 'surface', on: 'foreground', note: 'Wells, inset areas, table headers' },
  { token: 'card', on: 'card-foreground', note: 'Cards and panels' },
  { token: 'primary', on: 'primary-foreground', note: 'Crimson fills and CTAs' },
  { token: 'primary-hover', on: 'primary-foreground', note: 'Hover / pressed fill' },
  { token: 'brand', on: 'background', note: 'Text-safe crimson for links and icons' },
  { token: 'brand-subtle', on: 'brand', note: 'Crimson tint background' },
  { token: 'secondary', on: 'secondary-foreground', note: 'Chips, neutral buttons' },
  { token: 'muted', on: 'muted-foreground', note: 'Muted fill' },
  { token: 'muted-foreground', on: 'background', note: 'Secondary text' },
  { token: 'subtle-foreground', on: 'background', note: 'Tertiary meta labels' },
  { token: 'border', note: 'Hairline border' },
  { token: 'border-strong', note: 'Hover / emphasised border' },
  { token: 'input', note: 'Form control border' },
  { token: 'ring', note: 'Focus ring' },
  { token: 'destructive', on: 'primary-foreground', note: 'Errors and destructive actions' },
  { token: 'success', note: 'Success fill (text: success-foreground)' },
  { token: 'warning', note: 'Warning fill (text: warning-foreground)' },
  { token: 'info', note: 'Info fill (text: info-foreground)' },
  { token: 'inverse', on: 'inverse-foreground', note: 'Tooltip-like inverse chips' },
];

const STEPS = Array.from({ length: 12 }, (_, i) => i + 1);
const SCALES = ['gray', 'red'] as const;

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

const swatchCard = 'rounded-xl border border-border overflow-hidden bg-card text-card-foreground';
const sectionLabel = 'text-xs font-mono uppercase tracking-wider text-subtle-foreground';

/** Reads the resolved background colour of an element, re-reading whenever the theme class changes. */
function useComputedBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState('');

  useEffect(() => {
    const read = () => {
      if (ref.current) setValue(getComputedStyle(ref.current).backgroundColor);
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return { ref, value };
}

function RoleSwatch({ role }: { role: SemanticRole }) {
  const { ref, value } = useComputedBackground();
  const style: CSSProperties = {
    backgroundColor: `var(--${role.token})`,
    color: role.on ? `var(--${role.on})` : undefined,
  };
  return (
    <div className={swatchCard}>
      <div ref={ref} className="h-14 w-full flex items-center justify-center text-sm font-semibold border-b border-border" style={style}>
        {role.on ? 'Aa' : null}
      </div>
      <div className="p-3 space-y-0.5">
        <div className="text-sm font-medium">{role.token}</div>
        <div className="text-xs text-muted-foreground">{role.note}</div>
        <div className="text-[11px] font-mono text-subtle-foreground truncate">
          var(--{role.token}){role.on ? ` on --${role.on}` : ''}
        </div>
        <div className="text-[11px] font-mono text-subtle-foreground truncate" title={value}>
          {value}
        </div>
      </div>
    </div>
  );
}

function ScaleStep({ scale, step }: { scale: string; step: number }) {
  const { ref, value } = useComputedBackground();
  return (
    <div className="space-y-1 min-w-0">
      <div ref={ref} className="h-10 rounded-md border border-border" style={{ backgroundColor: `var(--${scale}-${step})` }} title={value} />
      <div className="text-[11px] font-mono text-subtle-foreground text-center">{step}</div>
    </div>
  );
}

function ScopedThemePreview({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <div className={`${theme} bg-signature text-foreground rounded-xl border border-border p-5 space-y-3`}>
      <div className={sectionLabel}>.{theme} subtree</div>
      <div className="bg-card text-card-foreground rounded-lg border border-border p-4 space-y-2">
        <div className="font-display font-semibold">Card title</div>
        <p className="text-sm text-muted-foreground">Semantic roles recompute inside this subtree.</p>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="default" size="sm">Primary</Button>
          <Button variant="secondary" size="sm">Secondary</Button>
          <span className="text-sm text-brand">Brand link</span>
        </div>
      </div>
    </div>
  );
}

function ThemeDemoView() {
  return (
    <div className="space-y-12 max-w-5xl pb-12">
      <div className="space-y-1 border-b border-border pb-6">
        <h1 className="text-3xl font-bold tracking-tight">Broadsage Theme Demo</h1>
        <p className="text-sm text-muted-foreground">
          Live reference of <code className="font-mono">@broadsage/tokens</code>: palette → brand → semantic → Tailwind.
          Swatches read <code className="font-mono">var(--token)</code>, so they follow the Theme toolbar.
        </p>
      </div>

      <Collapsible title="Brand Constants" defaultOpen>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Theme-independent. Use <code className="font-mono">bg-broadsage-*</code> classes or{' '}
            <code className="font-mono">{"import { brand } from '@broadsage/tokens/brand'"}</code> only where the colour itself is the content.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {BRAND_CONSTANTS.map((c) => (
              <div key={c.key} className={swatchCard}>
                <div className="h-14 w-full border-b border-border" style={{ backgroundColor: c.value }} />
                <div className="p-3 space-y-0.5">
                  <div className="text-sm font-medium">brand.{c.key}</div>
                  <div className="text-xs font-mono text-muted-foreground">{c.value}</div>
                  <div className="text-[11px] font-mono text-subtle-foreground truncate">{c.cssVar}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Collapsible>

      <Collapsible title="Semantic Roles" defaultOpen>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Components consume only these. Each maps to a Tailwind utility, e.g.{' '}
            <code className="font-mono">bg-surface</code>, <code className="font-mono">text-muted-foreground</code>,{' '}
            <code className="font-mono">border-border-strong</code>.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {SEMANTIC_ROLES.map((role) => (
              <RoleSwatch key={role.token} role={role} />
            ))}
          </div>
        </div>
      </Collapsible>

      <Collapsible title="Scoped Themes" defaultOpen>
        <div className="grid sm:grid-cols-2 gap-4">
          <ScopedThemePreview theme="light" />
          <ScopedThemePreview theme="dark" />
        </div>
      </Collapsible>

      <Collapsible title="Palette Scales" defaultOpen>
        <div className="space-y-5">
          <p className="text-sm text-muted-foreground">
            Radix-style 1–12 steps (<code className="font-mono">--gray-N</code>, <code className="font-mono">--red-N</code>) that semantic roles are built from. Use directly only for one-off illustration.
          </p>
          {SCALES.map((scale) => (
            <section key={scale} className="space-y-2">
              <h3 className={sectionLabel}>{scale}</h3>
              <div className="grid grid-cols-12 gap-2">
                {STEPS.map((step) => (
                  <ScaleStep key={step} scale={scale} step={step} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Collapsible>

      <Collapsible title="Typography" defaultOpen>
        <div className="space-y-4">
          <div className="font-display text-3xl font-bold tracking-tight">Heading 1 — Plus Jakarta Sans</div>
          <div className="font-display text-2xl font-semibold tracking-tight">Heading 2 — Plus Jakarta Sans</div>
          <div className="font-display text-lg font-semibold tracking-tight">Heading 3 — Plus Jakarta Sans</div>
          <div className="font-sans text-sm leading-relaxed">Body — Inter regular text for UI and documentation.</div>
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Mono — JetBrains Mono</div>
        </div>
      </Collapsible>

      <Collapsible title="Spacing Scale" defaultOpen>
        <div className="space-y-3">
          {SPACING_SCALE.map((s) => (
            <div key={s.name} className="flex items-center gap-4">
              <span className="w-24 text-xs font-mono text-muted-foreground">{s.name}</span>
              <div className="h-3 rounded bg-primary" style={{ width: `${s.px * 2}px` }} />
            </div>
          ))}
        </div>
      </Collapsible>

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
              className={`h-20 w-32 border border-border bg-card text-card-foreground flex items-center justify-center text-xs font-mono ${r.cls}`}
            >
              {r.label}
            </div>
          ))}
          <div className="h-20 w-32 surface-glass rounded-2xl flex items-center justify-center text-xs font-mono">
            surface-glass
          </div>
        </div>
      </Collapsible>

      <Collapsible title="Shadows" defaultOpen>
        <div className="flex flex-wrap gap-4">
          {[
            { label: 'z1', cls: 'shadow-sm' },
            { label: 'z2', cls: 'shadow-md' },
            { label: 'z3', cls: 'shadow-xl' },
          ].map((s) => (
            <div
              key={s.label}
              className={`h-14 w-14 rounded-lg border border-border bg-card text-card-foreground flex items-center justify-center text-xs font-mono ${s.cls}`}
            >
              {s.label}
            </div>
          ))}
        </div>
      </Collapsible>

      <Collapsible title="Buttons" defaultOpen>
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="default">primary</Button>
            <Button variant="secondary">secondary</Button>
            <Button variant="outline">outline</Button>
            <Button variant="ghost">ghost</Button>
            <Button variant="link">link</Button>
            <Button variant="default" disabled>disabled</Button>
          </div>
          <div className="rounded-xl border border-border p-5 bg-surface space-y-3">
            <div className="text-xs font-medium text-muted-foreground">Button inside surface</div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="default">primary</Button>
              <Button variant="secondary">secondary</Button>
              <Button variant="outline">outline</Button>
              <Button variant="ghost">ghost</Button>
              <Button variant="link">link</Button>
              <Button variant="default" disabled>disabled</Button>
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
