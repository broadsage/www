# Broadsage Color System & Accessibility Standards

The Broadsage visual identity uses a cohesive **4-color Rose-Crimson & Deep Nocturne palette** engineered for dark-first architectural authority, crisp light-mode clarity, and accessible contrast across every digital and print surface.

---

## 1. Essential Brand Colors (HEX)

| Role | Color Name | HEX | Contrast | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Brand Mark** | **Rose Crimson** | `#E11D48` | **4.70:1 AA** *(on White)* | Folded `"b"` mark across dark & light grounds, primary CTAs, and brand accents |
| **Dark Brand Surface** | **Deep Nocturne** | `#19122F` | **16.45:1 AAA** *(vs White)* | Emblem container tile, dark header bar, hero depth, and elevated UI chrome |
| **Primary Dark Ground** | **Obsidian Charcoal** | `#151515` | **18.14:1 AAA** *(vs White)* | Primary dark viewport ground, code containers, and light-mode wordmark ink |
| **Wordmark & Light Ground** | **Pure White** | `#FFFFFF` | **18.14:1 AAA** *(on Charcoal)* | Dark-mode `Broadsage` wordmark, headings, CTA typography, and light surfaces |

---

## 2. Usage & WCAG Accessibility Rules

- **Dark Mode (Default):** Obsidian Charcoal (`#151515`) & Deep Nocturne (`#19122F`) surfaces + Rose Crimson (`#E11D48`) `"b"` mark + Pure White (`#FFFFFF`) `Broadsage` wordmark. For crimson text, links and labels in product UI use the `brand` token (`text-brand`), which resolves to an AA-compliant crimson step in each theme.
- **Light Mode:** Pure White (`#FFFFFF`) / Crisp Alabaster (`#FAFAFA`) surfaces + Rose Crimson (`#E11D48`) `"b"` mark + Obsidian Charcoal (`#151515`) `Broadsage` wordmark.
- **Solid Crimson Surfaces:** When rendering a mark on solid Rose Crimson (`#E11D48`), use Pure White (`#FFFFFF`) monochrome (`4.70:1 AA`) or wrap inside a Pure White badge rather than placing crimson directly on crimson.

---

## 3. Digital Design Tokens (`@broadsage/tokens`)

Product and web surfaces never use the HEX values above directly. They consume layered tokens:

| Layer | File | Purpose |
| :--- | :--- | :--- |
| **Palette** | `src/palette/*.css` | 12-step gray & crimson scales (solid + alpha, sRGB + Display-P3) per theme, plus status hues |
| **Brand constants** | `src/brand.json` → generated `brand.css` / `brand-theme.css` / `brand.mjs` | The HEX values in §1, for logos, swatches and SVG export |
| **Semantic roles** | `src/semantic.css` | `--background`, `--foreground`, `--primary`, `--brand`, `--border`, `--ring`, status, code… |
| **Tailwind** | `src/theme.css`, `src/tailwind.css` | Utilities (`bg-primary`, `text-muted-foreground`) and signature motifs (`bg-signature`, `surface-glass`) |

Key roles and measured contrast on the default background:

| Token | Light | Dark | Contrast |
| :--- | :--- | :--- | :--- |
| `--primary` (fills) | Rose Crimson | Rose Crimson | `4.70:1` with `--primary-foreground` |
| `--brand` (crimson text) | crimson-11 | crimson-11 | `5.6:1` / `8.1:1` |
| `--foreground` | gray-12 | gray-12 | `≈15:1` |
| `--muted-foreground` | gray-11 | gray-11 | `6.2:1` / `8.2:1` |
| `--subtle-foreground` | gray-10→11 mix | gray-10→11 mix | `≥4.6:1` |
| `--input` (border) | gray-9 | gray-9 | `≥3.4:1` (WCAG 1.4.11) |

**Signature warmth:** grounds mix a touch of crimson into neutral gray (`--warmth`: `15%` light for a clean near-white canvas, `40%` dark so it reads as warm Obsidian rather than flat black). The site header and footer always use exact Obsidian Charcoal (`bg-broadsage-charcoal`, `#151515`). Set `--warmth: 0%` on any subtree for a neutral variant.

**Scoped themes:** add `class="dark"` or `class="light"` to any element (e.g. a header that is always dark) and every token inside follows that theme — no per-component overrides.
