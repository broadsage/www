# Broadsage Official Brand Kit & Style Guide

> **“Broad Vision, Sage Guidance — Open to Everyone”**  
> *Enterprise Open Source • Managed Cloud Platforms • Agentic Engineering Tools*

Official brand assets, design tokens, typography specifications, and usage guidelines for **Broadsage**.

---

## Brand Positioning

Broadsage is an enterprise open-source software company delivering production applications, managed cloud platforms, and agentic engineering tools backed by 24/7 enterprise support—empowering teams with mission-critical stability and zero vendor lock-in.

- **Name:** `Broadsage` (always one word, title case; never `Broad Sage` or `BroadSage`)
- **Tagline:** *“Broad Vision, Sage Guidance — Open to Everyone.”*
- **Media & Permissions:** `brand@broadsage.com`

---

## Color System (HEX)

| Role | Name | HEX |
| :--- | :--- | :--- |
| **Primary Brand Mark** | **Rose Crimson** | `#E11D48` |
| **Campaign Accent Canvas** | **Deep Nocturne** | `#19122F` |
| **Primary Dark Ground** | **Obsidian Charcoal** | `#151515` |
| **Wordmark & Light Ground** | **Pure White** | `#FFFFFF` |

---

## Typography

- **Wordmark:** **Momo Trust Display** (outlined vector geometry in all official `Broadsage` lockups)
- **Display & UI Headings:** **Plus Jakarta Sans** (`600`–`800`)
- **Body & Documentation:** **Inter** (`400`–`500`)
- **Code & CLI:** **JetBrains Mono** (`400`–`600`)

---

## Project Structure

```text
broadsage-brand-kit/
├── public/
│   ├── CNAME                           # Custom domain (brand.broadsage.com)
│   ├── broadsage-brand-assets.zip      # Full downloadable brand kit archive
│   └── logos/vector/                   # 10 production SVG marks (transparent-first)
│       ├── broadsage_logo_mark.svg
│       ├── broadsage_logo_horizontal.svg
│       ├── broadsage_logo_horizontal_light.svg
│       ├── broadsage_logo_horizontal_mono_black.svg
│       ├── broadsage_logo_horizontal_mono_white.svg
│       ├── broadsage_logo_monochrome_black.svg
│       ├── broadsage_logo_monochrome_white.svg
│       ├── broadsage_app_icon.svg
│       ├── broadsage_logo_avatar.svg
│       └── broadsage_favicon.svg
├── src/                                # Astro + React 19 brand portal
├── tokens/                             # CSS palette, semantic tokens & JSON (source: packages/tokens/src)
├── scripts/                            # ZIP asset packager
└── guidelines/                         # Detailed color, typography, usage & implementation docs
```

---

## Quick Start

```bash
npm install
npm run dev              # Local development server
npm run build:pack       # Rebuild public/broadsage-brand-assets.zip
npm run build            # Production static build (dist/)
```

### Using Design Tokens

```css
@import "./tokens/index.css";

.brand-accent {
  background-color: var(--background);
  color: var(--primary);
}
```

---

## Key Usage Rules

- **Clearspace:** Maintain at least `0.25 × Height` around standalone marks and `1 × cap-height` around horizontal lockups.
- **No Distortion:** Always scale proportionally with the aspect ratio locked; never recolor with unapproved hues.
- **Documentation:** See [COLOR_SYSTEM.md](./guidelines/COLOR_SYSTEM.md), [TYPOGRAPHY.md](./guidelines/TYPOGRAPHY.md), [DO_AND_DONT.md](./guidelines/DO_AND_DONT.md), and [IMPLEMENTATION.md](./guidelines/IMPLEMENTATION.md).

<!-- Cloudflare Workers deployment: brand.broadsage.com -->
