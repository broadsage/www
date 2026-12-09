# Broadsage Typography Hierarchy & Standards

Broadsage uses **Momo Trust Display** (outlined vector geometry) for the official `Broadsage` wordmark, paired with **Plus Jakarta Sans** for UI/display headings, **Inter** for long-form technical prose, and **JetBrains Mono** for developer ergonomics.

---

## 1. Primary Font Stack

```css
/* Display & UI Headings (Enterprise Geometric Sans) */
font-family: "Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

/* UI, Documentation & Prose */
font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

/* Code, Terminal, and Configuration */
font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
```

---

## 2. Scale & Hierarchy Table

| Level | Size | Weight | Line Height | Tracking | Application |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wordmark** | Outlined SVG (`440×120`) | Momo Trust Display | `1.0` | Balanced | Primary `Broadsage` logo lockup |
| **Display / Hero** | `48px` | ExtraBold (800) | `1.15` | `-1.0px` | Landing page hero statements |
| **Title / H1** | `36px` | Bold (700-800) | `1.2` | `-0.75px` | Major documentation section |
| **Section / H2** | `24px` | Bold (700) | `1.3` | `-0.5px` | Feature headers, modal titles |
| **Subsection / H3** | `18px` | SemiBold (600) | `1.4` | `0px` | Card headers, table groups |
| **Body (Regular)** | `15px` | Regular (400) | `1.6` | `0px` | Documentation paragraphs, articles |
| **Caption / Meta** | `12px` | Medium (500) | `1.4` | `0.5px` | Timestamps, tags, footnotes |
| **Code / CLI** | `13px` | Medium (500) | `1.5` | `0px` | Terminal blocks, code snippets |

---

## 3. The Broadsage Wordmark Construction

The primary horizontal lockup pairs the **30° Isometric Folded `"b"`** mark (`270` unit mark optically centered against the `"Broadsage"` cap-height) with the title-case outlined **`Broadsage`** vector wordmark:
- **Dark Ground:** Rose Crimson (`#E11D48`) `"b"` mark + Pure White (`#FFFFFF`) `Broadsage` wordmark on Deep Nocturne (`#19122F`) or Obsidian Charcoal (`#151515`).
- **Light Ground:** Rose Crimson (`#E11D48`) `"b"` mark + Obsidian Charcoal (`#151515`) `Broadsage` wordmark on Pure White (`#FFFFFF`).
- **Tagline Placement:** Reserve *“Broad Vision, Sage Guidance — Open to Everyone”* for hero banners, social headers, and press boilerplate rather than baking it into the primary logo lockup.
