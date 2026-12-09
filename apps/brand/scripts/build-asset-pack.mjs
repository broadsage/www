import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { Resvg } from '@resvg/resvg-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf-8'));

const tmpDir = path.join(rootDir, 'dist-zip-tmp');
const zipOutput = path.join(rootDir, 'public', 'broadsage-brand-assets.zip');

if (fs.existsSync(tmpDir)) {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
fs.mkdirSync(tmpDir, { recursive: true });

const dirs = {
  logosSvg: path.join(tmpDir, 'logos', 'vector-svg'),
  logosPng: path.join(tmpDir, 'logos', 'high-dpi-png'),
  tokens: path.join(tmpDir, 'tokens'),
};

Object.values(dirs).forEach((d) => fs.mkdirSync(d, { recursive: true }));

console.log('--- Packaging Broadsage Official Brand Kit ---');

// 1. Copy Logo SVGs
const logoSvgSrc = path.join(rootDir, 'public', 'logos', 'vector');
const logoFiles = fs.readdirSync(logoSvgSrc).filter((f) => f.endsWith('.svg'));
for (const file of logoFiles) {
  const content = fs.readFileSync(path.join(logoSvgSrc, file), 'utf-8');
  fs.writeFileSync(path.join(dirs.logosSvg, file), content);

  // Render Ultra-Crisp High-DPI PNGs (2048px square / 3520x960 horizontal)
  const isHorizontal = file.includes('horizontal');
  const targetWidth = isHorizontal ? 3520 : 2048;
  const resvg = new Resvg(content, {
    fitTo: { mode: 'width', value: targetWidth },
    font: {
      loadSystemFonts: true,
      defaultFontFamily: 'Helvetica Neue',
    },
  });
  const pngData = resvg.render().asPng();
  const pngName = file.replace('.svg', '.png');
  fs.writeFileSync(path.join(dirs.logosPng, pngName), pngData);
  console.log(`✓ Logo rendered: ${pngName} (${targetWidth}px)`);
}

// 2. Copy Design Tokens
const tokenFiles = ['colors.json', 'colors.css', 'tailwind.config.js'];
for (const file of tokenFiles) {
  const tokenPath = path.join(rootDir, 'tokens', file);
  if (fs.existsSync(tokenPath)) {
    fs.copyFileSync(tokenPath, path.join(dirs.tokens, file));
  }
}
console.log('✓ Design tokens copied');

// 4. Create README Cheat Sheet
const readmeContent = `========================================================================
BROADSAGE OFFICIAL BRAND ASSETS & PRESS KIT (v${pkg.version})
Broad Vision, Sage Guidance — Open to Everyone
https://brand.broadsage.com
========================================================================

1. OFFICIAL NAMING CONVENTION & PRESS INQUIRIES
   - Correct:   Broadsage (one word, title case in prose and primary wordmark)
   - Incorrect: Broad Sage (never separated)
   - Incorrect: BroadSage (never camelCase)
   - Incorrect: broadsage (never lowercase in formal text)
   - Press & Media Inquiries: brand@broadsage.com

2. OFFICIAL PRESS BOILERPLATE (PRE-APPROVED COPY)
   [One-Sentence Elevator Pitch]
   "Broadsage is an enterprise open-source software company developing cloud-native applications and developer platforms — Broad Vision, Sage Guidance, Open to Everyone."

   [Standard Boilerplate]
   "Broadsage is an enterprise open-source software company developing production applications, cloud-native developer platforms, and agentic engineering tools. Modeled on proven enterprise open-source principles, Broadsage delivers hardened application architectures and sovereign developer runtimes, empowering engineering teams with mission-critical stability and zero vendor lock-in."

3. CORE COLOR PALETTE (HEX)
   - Rose Crimson (Primary Mark):         #E11D48
   - Deep Nocturne (Campaign Surface):    #19122F
   - Obsidian Charcoal (Dark Ground):     #151515
   - Pure White (Wordmark & Light):       #FFFFFF

4. GROUND & CONTRAST RULES
   - All official Broadsage marks and horizontal lockups are shipped as transparent SVGs/PNGs.
   - Dark Surfaces: Use Rose Crimson (#E11D48) Folded B mark + Pure White (#FFFFFF) Broadsage wordmark on Obsidian Charcoal (#151515) or Deep Nocturne (#19122F).
   - Pure White Grounds: Use Rose Crimson (#E11D48) Folded B mark + Obsidian Charcoal (#151515) Broadsage wordmark.
   - Solid Rose-Crimson Grounds: When printing on solid Rose Crimson (#E11D48),
     use the solid Pure White (#FFFFFF) monochrome lockup or pure white containment. Never place crimson on crimson.

5. TYPOGRAPHY STACKS
   - Display & Wordmark: Outlined Broadsage Vector Geometry / "Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif
   - UI & Prose:         "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
   - Code & CLI:         "JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace

6. FOLDER CONTENTS
   /logos/vector-svg/   -> Infinite-resolution SVG vector marks
   /logos/high-dpi-png/ -> Transparent PNGs (2048px square & 3520x960 horizontal)
   /tokens/             -> CSS variables, Tailwind config, and JSON tokens

7. TRADEMARK, FORKS & ATTRIBUTION
   - Broadsage and the Broadsage logo are trademarks of Broadsage.
   - Forks & Derivatives: While the underlying software is open source,
     downstream builds, forks, or hosted derivatives may not use the Broadsage
     name or Rose Crimson "b" mark without a commercial agreement. Factual
     references (e.g., "forked from Broadsage") are permitted without implying
     official endorsement.
   - Approved Attribution: Community members and vendors building on Broadsage
     should use plain text or a neutral monochrome badge with:
     "Built with Broadsage Engineering" or "Powered by Broadsage".
   - For licensing, partnerships, and press inquiries: brand@broadsage.com

For complete live guidelines, token matrix, and vector canvas tools, visit:
https://brand.broadsage.com
`;

fs.writeFileSync(path.join(tmpDir, 'README-BRAND-GUIDELINES.txt'), readmeContent);

// 5. Create ZIP Archive
try {
  if (fs.existsSync(zipOutput)) {
    fs.unlinkSync(zipOutput);
  }
  execSync(`cd "${tmpDir}" && zip -r "${zipOutput}" . -x "*.DS_Store"`, { stdio: 'inherit' });
  const stats = fs.statSync(zipOutput);
  console.log(`✓ Successfully generated ${zipOutput} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

