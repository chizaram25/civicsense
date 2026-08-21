// Generates lib/ionicons.ts from the installed `ionicons` package SVG assets.
// Run: node scripts/generate-icons.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const svgDir = resolve(__dirname, '..', 'node_modules', 'ionicons', 'dist', 'ionicons', 'svg');

// Every icon name used across the app (categories + UI chrome).
const NAMES = [
  // Category icons
  'alert-circle-outline', 'bulb-outline', 'trash-outline', 'rainy-outline',
  'water-outline', 'flash-outline', 'car-outline', 'brush-outline',
  'umbrella-outline', 'volume-high-outline', 'clipboard-outline',
  // Navigation
  'menu-outline', 'close-outline', 'home-outline', 'home', 'location-outline',
  'location', 'camera-outline', 'camera', 'stats-chart-outline', 'stats-chart',
  'person-outline', 'person', 'globe-outline',
  // Status / feedback
  'checkmark-outline', 'checkmark', 'checkmark-circle-outline', 'checkmark-circle',
  'checkmark-done-outline', 'close-circle', 'information-circle',
  // Actions / forms
  'create-outline', 'document-text-outline', 'pricetag-outline', 'send-outline',
  'cloud-offline-outline', 'search-outline', 'thumbs-up-outline', 'construct-outline',
  'sparkles-outline', 'trophy-outline', 'hardware-chip-outline',
  'trending-up-outline', 'trending-down-outline', 'eye-outline',
  'file-tray-outline', 'mail-outline', 'business-outline', 'people-outline',
];

const entries = [];
const missing = [];

for (const name of NAMES) {
  try {
    const raw = readFileSync(resolve(svgDir, `${name}.svg`), 'utf8');
    // Extract everything between the <svg ...> and </svg> tags.
    const inner = raw
      .replace(/^[\s\S]*?<svg[^>]*>/, '')
      .replace(/<\/svg>[\s\S]*$/, '')
      .trim();
    // Drop ionicons' CSS-class hooks; styling is handled by the <Icon> wrapper.
    const cleaned = inner.replace(/\s*class="[^"]*"/g, '');
    entries.push(`  '${name}': '${cleaned}'`);
  } catch {
    missing.push(name);
  }
}

if (missing.length) {
  console.error('MISSING ICONS:', missing.join(', '));
  process.exit(1);
}

const output = `// Auto-generated from the official \`ionicons\` package (MIT license).
// Regenerate with: node scripts/generate-icons.mjs — do not edit by hand.
// Each value is the inner SVG markup (one or more <path> elements) for a 512x512 viewBox.

export const IONICON_PATHS: Record<string, string> = {
${entries.join(',\n')}
};
`;

writeFileSync(resolve(__dirname, '..', 'lib', 'ionicons.ts'), output);
console.log(`Generated lib/ionicons.ts with ${entries.length} icons.`);
