#!/usr/bin/env node
// Generates brand.css, brand-theme.css (Tailwind utilities) and brand.mjs/.d.mts from brand.json.
// `--check` exits non-zero when generated files are stale (used by lint/CI).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const tokens = JSON.parse(fs.readFileSync(path.join(src, 'brand.json'), 'utf8'));
const entries = Object.entries(tokens).filter(([key]) => !key.startsWith('$'));

const camel = (key) => key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const header = '/* Generated from brand.json by scripts/generate.mjs — do not edit. */\n';

const outputs = {
  'brand.css': `${header}:root {\n${entries
    .map(([key, { value, description }]) => `  --broadsage-${key}: ${value.toLowerCase()}; /* ${description} */`)
    .join('\n')}\n}\n`,
  'brand-theme.css': `${header}@theme inline {\n${entries
    .map(([key]) => `  --color-broadsage-${key}: var(--broadsage-${key});`)
    .join('\n')}\n}\n`,
  'brand.mjs': `${header}export const brand = Object.freeze({\n${entries
    .map(([key, { value }]) => `  ${camel(key)}: '${value}',`)
    .join('\n')}\n});\n`,
  'brand.d.mts': `${header}export declare const brand: Readonly<{\n${entries
    .map(([key]) => `  ${camel(key)}: string;`)
    .join('\n')}\n}>;\n`,
};

const check = process.argv.includes('--check');
let stale = false;
for (const [file, content] of Object.entries(outputs)) {
  const target = path.join(src, file);
  const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
  if (current === content) continue;
  if (check) {
    console.error(`✗ ${file} is out of date — run: pnpm --filter @broadsage/tokens generate`);
    stale = true;
  } else {
    fs.writeFileSync(target, content);
    console.log(`✓ ${file}`);
  }
}
process.exit(stale ? 1 : 0);
