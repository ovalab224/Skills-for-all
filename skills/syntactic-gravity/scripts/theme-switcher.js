#!/usr/bin/env node
/**
 * theme-switcher.js
 * Applies theme variants by mutating CSS custom properties
 * Usage: node scripts/theme-switcher.js [variant] [output.css]
 * 
 * Variants: default, evil-mode, print, high-contrast
 */

const THEMES = {
  default: {
    name: 'Syntactic Gravity (Default)',
    colors: {
      '--color-void': '#03070C',
      '--color-void-elevated': '#0A141F',
      '--color-phosphor': '#00FF88',
      '--color-phosphor-hover': '#00E67A',
      '--color-phosphor-active': '#00CC6A',
      '--color-copper': '#D47A2A',
      '--color-copper-hover': '#C46A1A',
      '--color-mercury': '#A8B2C0',
      '--color-mercury-dim': '#6B7A8C',
      '--color-error': '#FF4444',
      '--color-info': '#00D4FF',
      '--color-border': 'rgba(255,255,255,0.06)',
      '--color-border-focus': '#00FF88',
      '--color-prism': 'linear-gradient(135deg, #00FF88 0%, #D47A2A 33%, #7C3AED 66%, #00D4FF 100%)'
    }
  },

  'evil-mode': {
    name: 'Evil Mode (Konami)',
    description: 'Red/black glitch theme — activated by ↑↑↓↓←→←→BA',
    colors: {
      '--color-void': '#0A0000',
      '--color-void-elevated': '#1A0000',
      '--color-phosphor': '#FF0044',
      '--color-phosphor-hover': '#E6003A',
      '--color-phosphor-active': '#CC0033',
      '--color-copper': '#FF3300',
      '--color-copper-hover': '#E62E00',
      '--color-mercury': '#FF8888',
      '--color-mercury-dim': '#AA4444',
      '--color-error': '#FF0000',
      '--color-info': '#FF6600',
      '--color-border': 'rgba(255,0,68,0.2)',
      '--color-border-focus': '#FF0044',
      '--color-prism': 'linear-gradient(135deg, #FF0044 0%, #FF3300 33%, #8B0000 66%, #FF6600 100%)'
    }
  },

  print: {
    name: 'Print (High Contrast)',
    description: 'Clean specification document for printing',
    colors: {
      '--color-void': '#FFFFFF',
      '--color-void-elevated': '#F5F5F5',
      '--color-phosphor': '#006600',
      '--color-phosphor-hover': '#005500',
      '--color-phosphor-active': '#004400',
      '--color-copper': '#8B4513',
      '--color-copper-hover': '#6B3510',
      '--color-mercury': '#333333',
      '--color-mercury-dim': '#666666',
      '--color-error': '#CC0000',
      '--color-info': '#0066CC',
      '--color-border': '#CCCCCC',
      '--color-border-focus': '#006600',
      '--color-prism': 'none'
    }
  },

  'high-contrast': {
    name: 'High Contrast (prefers-contrast: more)',
    description: 'WCAG AAA compliant — maximum contrast',
    colors: {
      '--color-void': '#000000',
      '--color-void-elevated': '#0A0A0A',
      '--color-phosphor': '#00FF00',
      '--color-phosphor-hover': '#00E600',
      '--color-phosphor-active': '#00CC00',
      '--color-copper': '#FFAA00',
      '--color-copper-hover': '#FF9900',
      '--color-mercury': '#FFFFFF',
      '--color-mercury-dim': '#CCCCCC',
      '--color-error': '#FF0000',
      '--color-info': '#00FFFF',
      '--color-border': '#FFFFFF',
      '--color-border-focus': '#00FF00',
      '--color-prism': 'linear-gradient(135deg, #00FF00 0%, #FFAA00 33%, #FF0000 66%, #00FFFF 100%)'
    }
  }
};

function generateCss(themeName) {
  const theme = THEMES[themeName];
  if (!theme) {
    console.error(`❌ Unknown theme: ${themeName}`);
    console.error(`Available: ${Object.keys(THEMES).join(', ')}`);
    process.exit(1);
  }

  let css = `/* ${theme.name} */\n`;
  if (theme.description) {
    css += `/* ${theme.description} */\n`;
  }
  css += `:root {\n`;

  for (const [prop, value] of Object.entries(theme.colors)) {
    css += `  ${prop}: ${value};\n`;
  }

  // Theme-specific adjustments
  if (themeName === 'print') {
    css += `
  --font-display: Georgia, serif;
  --font-heading: Georgia, serif;
  --font-body: Georgia, serif;
  --text-display: 2.5rem;
  --text-h1: 2rem;
  --text-h2: 1.5rem;
`;

    css += `
  --shadow-elevate: none;
  --shadow-elevate-high: none;
  --shadow-focus: 0 0 0 4px #006600;
`;
  }

  if (themeName === 'high-contrast') {
    css += `
  --shadow-focus: 0 0 0 4px #00FF00;
  --opacity-disabled: 0.7;
`;
  }

  if (themeName === 'evil-mode') {
    css += `
  --dur-ambient: 2s;
  --motion-ambient: 2s linear;
`;
  }

  css += '}\n';

  // Reduced motion override
  css += `
@media (prefers-reduced-motion: reduce) {
  :root {
    --dur-fast: 0.01ms;
    --dur-base: 0.01ms;
    --dur-slow: 0.01ms;
    --dur-spring: 0.01ms;
    --dur-bounce: 0.01ms;
    --dur-elastic: 0.01ms;
    --dur-ambient: 0.01ms;
  }
}\n`;

  return css;
}

function generateJs(themeName) {
  const theme = THEMES[themeName];
  if (!theme) return '';

  return `// ${theme.name} — Runtime Theme Switcher
// Usage: import { applyTheme } from './theme-${themeName}.js'; applyTheme();

const theme = {
  name: '${themeName}',
  colors: ${JSON.stringify(theme.colors, null, 2)}
};

export function applyTheme() {
  const root = document.documentElement;
  for (const [prop, value] of Object.entries(theme.colors)) {
    root.style.setProperty(prop, value);
  }
  console.log('🎨 Applied theme:', theme.name);
}

export function removeTheme() {
  const root = document.documentElement;
  for (const prop of Object.keys(theme.colors)) {
    root.style.removeProperty(prop);
  }
}

export default theme;
`;
}

function main() {
  const args = process.argv.slice(2);
  const variant = args[0] || 'default';
  const output = args[1];

  const css = generateCss(variant);

  if (output) {
    fs.writeFileSync(output, css);
    console.log(`✅ Written to ${output}`);
  } else {
    console.log(css);
  }

  // Also generate JS module
  const jsOutput = output?.replace('.css', '.js') || `theme-${variant}.js`;
  const js = generateJs(variant);
  fs.writeFileSync(jsOutput, js);
  console.log(`✅ Written to ${jsOutput}`);
}

import fs from 'fs';
main();