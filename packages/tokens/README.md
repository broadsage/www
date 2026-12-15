# @broadsage/tokens

Design tokens for every Broadsage surface. Pure CSS custom properties, with a Tailwind v4 layer on top.

## Usage

```css
/* Tailwind v4 apps (recommended) */
@import "tailwindcss";
@import "@broadsage/tokens/tailwind.css";
```

```css
/* Any CSS (no Tailwind) */
@import "@broadsage/tokens";
.button { background: var(--primary); color: var(--primary-foreground); }
```

```ts
// JS / SVG (logo fills, meta theme-color, documentation)
import { brand } from '@broadsage/tokens/brand';
brand.crimson; // '#E11D48'
```

## Layers

| Layer | Source | Consume? |
| --- | --- | --- |
| Palette (`--gray-1…12`, `--red-1…12`, alpha, status) | `src/palette/*.css` | No: only semantic roles read it (CSS vars only, no utilities) |
| Brand constants (`--broadsage-*`, `bg-broadsage-*`) | `src/brand.json` → generated `brand.css`, `brand-theme.css`, `brand.mjs` | Logos and brand swatches |
| Semantic roles (`--background`, `--primary`, `--brand`, …) | `src/semantic.css` | **Yes, always for UI** |
| Tailwind utilities + signature motifs | `src/theme.css`, `src/tailwind.css` | Yes |

Theme switching uses the `.light` and `.dark` classes, which also work on a subtree: `<header class="dark">`.

### Semantic roles

`background` `foreground` `surface` `surface-hover` `card` `popover` `primary` `primary-hover` `primary-foreground`
`brand` `brand-subtle` `brand-border` `secondary` `secondary-hover` `muted` `muted-foreground` `subtle-foreground`
`border` `border-strong` `input` `ring` `destructive` `success` `warning` `info` (+ `-foreground`) `ink` `inverse` `overlay`
`code-*`

Use `primary` for crimson **fills** and `brand` for crimson **text and icons**. `brand` is tuned per theme to stay ≥ 4.5:1.

### Signature utilities

`bg-signature` (warm canvas, crimson glows, 28px dot motif, blush wash) · `surface-glass` (frosted panel)

Set `--warmth` (default `15%` light, `40%` dark) to tune how much crimson is mixed into neutral grounds; `0%` gives a neutral variant.

## Editing brand constants

Edit `src/brand.json`, then run:

```sh
pnpm --filter @broadsage/tokens generate   # writes brand.css, brand-theme.css, brand.mjs, brand.d.mts
pnpm --filter @broadsage/tokens lint       # fails if generated files are stale
```
