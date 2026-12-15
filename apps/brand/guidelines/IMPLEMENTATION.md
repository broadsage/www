# Broadsage Digital & Physical Implementation Guide

How to implement the official Broadsage brand assets across various software platforms and production environments.

---

## 1. GitHub Organization (`github.com/broadsage`)

1. **Avatar:**
   - Upload `public/logos/vector/broadsage_logo_avatar.svg` (or export as 512×512 PNG).
   - Hosted CDN: `https://brand.broadsage.com/logos/vector/broadsage_logo_avatar.svg`.
   - This avatar features a circular Rose Crimson (`#E11D48`) boundary ring on Deep Nocturne (`#19122F`), optimized for round profile display.

2. **README Hero Banner:**
   In `.github/profile/README.md` or repository READMEs:
   ```markdown
   [![Broadsage Platform](https://brand.broadsage.com/banners/github-welcome.png)](https://broadsage.com)
   ```

---

## 2. Repository Lifecycle Status Badges (800 × 200)

Place at the top of individual project README files to communicate repository maturity tier:

```markdown
<!-- Official Production Tier -->
[![Tier 1 Official](https://brand.broadsage.com/banners/official.png)](https://broadsage.com)

<!-- Incubator Experimental Lab -->
[![Broadsage Incubator](https://brand.broadsage.com/banners/incubator.png)](https://broadsage.com)

<!-- Community Contributed Plugin / Sidecar -->
[![Community Contributed](https://brand.broadsage.com/banners/community.png)](https://broadsage.com)
```

---

## 3. Social Media Suites

1. **LinkedIn Company Page:**
   - Dimensions: `1128 × 191 px`
   - File: `public/banners/linkedin-cover.png` (Vector: `public/banners/vector/broadsage_linkedin_cover.svg`)
   - Calibrated safe zone leaves lower-left clearance for the circular profile avatar.

2. **X / Twitter Profile:**
   - Dimensions: `1500 × 500 px` (3:1 aspect ratio)
   - File: `public/banners/twitter-header.png` (Vector: `public/banners/vector/broadsage_twitter_header.svg`)
   - Safe zone provides bottom-left clearance for the circular profile picture.

---

## 4. Web Platform & Documentation (`broadsage.com`)

1. **Favicon:**
   Link `public/logos/vector/broadsage_favicon.svg` in `<head>`:
   ```html
   <link rel="icon" type="image/svg+xml" href="/logos/vector/broadsage_favicon.svg">
   ```

2. **Navbar Header:**
   ```html
   <!-- `dark` scopes the header to the dark token set in both site themes -->
   <header class="dark bg-background border-b border-border py-3 px-6">
     <a href="/" class="inline-block">
       <img src="/logos/vector/broadsage_logo_horizontal.svg" alt="Broadsage" class="h-9 w-auto"/>
     </a>
   </header>
   ```

---

## 5. Physical Swag & Merch Specifications

- **Die-Cut Vinyl Hex Stickers:** Base size $2.5" \times 2.5"$ or $3" \times 3"$, matte UV protective laminate featuring the 30° isometric `"b"` mark.
- **Enamel Pins:** Hard enamel, polished dark nickel metal base with Rose Crimson (`#E11D48`) and Deep Nocturne (`#19122F`) fills.
- **Apparel (Hoodies & T-Shirts):** Obsidian Charcoal fabric (`#151515`) or Deep Nocturne (`#19122F`), screen print or direct-to-garment (DTG) with high-density Rose Crimson (`#E11D48`) and Pure White (`#FFFFFF`) ink for the chest monogram.
