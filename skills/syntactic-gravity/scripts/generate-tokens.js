#!/usr/bin/env node
/**
 * generate-tokens.js
 * Transforms references/tokens.json into multiple output formats
 * 
 * Outputs:
 * - dist/tokens.css       — CSS Custom Properties
 * - dist/tokens.json      — Cleaned JSON for JS consumption
 * - dist/tailwind.config.js — Tailwind theme extension
 * - dist/tokens.d.ts      — TypeScript definitions
 */

import fs from 'fs';
import path from 'path';

const SRC = path.resolve(process.cwd(), 'references/tokens.json');
const DIST = path.resolve(process.cwd(), '../dist');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadTokens() {
  return JSON.parse(fs.readFileSync(SRC, 'utf-8'));
}

function flatten(obj, prefix = '') {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    const newKey = prefix ? `${prefix}-${key}` : key;
    if (typeof value === 'object' && value !== null && !('value' in value)) {
      Object.assign(result, flatten(value, newKey));
    } else if (value && typeof value === 'object' && 'value' in value) {
      result[newKey] = value.value;
    } else if (typeof value === 'string' || typeof value === 'number') {
      result[newKey] = value;
    }
  }
  return result;
}

function toCssVars(tokens) {
  const flat = flatten(tokens);
  let css = ':root {\n';
  for (const [key, value] of Object.entries(flat)) {
    css += `  --${key}: ${value};\n`;
  }
  css += '}\n';
  return css;
}

function toTailwindConfig(tokens) {
  const config = {
    theme: {
      extend: {
        colors: {},
        spacing: {},
        borderRadius: {},
        fontSize: {},
        fontFamily: {},
        lineHeight: {},
        letterSpacing: {},
        transitionDuration: {},
        transitionTimingFunction: {},
        boxShadow: {},
        zIndex: {},
        opacity: {}
      }
    }
  };

  // Colors
  for (const [name, value] of Object.entries(tokens.color)) {
    if (value.value) {
      config.theme.extend.colors[name] = value.value;
    }
  }

  // Spacing
  for (const [name, value] of Object.entries(tokens.space.scale)) {
    config.theme.extend.spacing[name] = value;
  }

  // Border Radius
  for (const [name, value] of Object.entries(tokens.radius.scale)) {
    config.theme.extend.borderRadius[name] = value;
  }

  // Font Sizes
  for (const [name, value] of Object.entries(tokens.typography.fontSizes)) {
    config.theme.extend.fontSize[name] = value;
  }

  // Font Families
  for (const [name, value] of Object.entries(tokens.typography.fontFamilies)) {
    config.theme.extend.fontFamily[name] = [value];
  }

  // Line Heights
  for (const [name, value] of Object.entries(tokens.typography.lineHeights)) {
    config.theme.extend.lineHeight[name] = value;
  }

  // Letter Spacing
  for (const [name, value] of Object.entries(tokens.typography.letterSpacings)) {
    config.theme.extend.letterSpacing[name] = value;
  }

  // Motion Durations
  for (const [name, value] of Object.entries(tokens.motion.durations)) {
    config.theme.extend.transitionDuration[name] = value;
  }

  // Motion Easings
  for (const [name, value] of Object.entries(tokens.motion.easings)) {
    config.theme.extend.transitionTimingFunction[name] = value;
  }

  // Shadows
  for (const [name, value] of Object.entries(tokens.shadows)) {
    config.theme.extend.boxShadow[name] = value;
  }

  // Z-Index
  for (const [name, value] of Object.entries(tokens.zIndex)) {
    config.theme.extend.zIndex[name] = value;
  }

  // Opacity
  for (const [name, value] of Object.entries(tokens.opacity)) {
    config.theme.extend.opacity[name] = value;
  }

  return `/** @type {import('tailwindcss').Config} */\nmodule.exports = ${JSON.stringify(config, null, 2)};`;
}

function toTypeScript(tokens) {
  const flat = flatten(tokens);
  let ts = '// Auto-generated from tokens.json\n';
  ts += 'export interface DesignTokens {\n';
  for (const key of Object.keys(flat).sort()) {
    ts += `  '--${key}': string;\n`;
  }
  ts += '}\n\n';
  ts += 'export const tokens: DesignTokens = {\n';
  for (const [key, value] of Object.entries(flat).sort()) {
    ts += `  '--${key}': ${JSON.stringify(value)},\n`;
  }
  ts += '};\n';
  return ts;
}

function toCleanJson(tokens) {
  const clean = {};
  for (const [category, values] of Object.entries(tokens)) {
    if (typeof values === 'object' && values !== null) {
      clean[category] = {};
      for (const [key, value] of Object.entries(values)) {
        if (value && typeof value === 'object' && 'value' in value) {
          clean[category][key] = value.value;
        } else if (typeof value === 'object') {
          clean[category][key] = value;
        } else {
          clean[category][key] = value;
        }
      }
    }
  }
  return clean;
}

function main() {
  console.log('🔧 Generating design tokens...\n');

  const tokens = loadTokens();
  ensureDir(DIST);

  // CSS Custom Properties
  const css = toCssVars(tokens);
  fs.writeFileSync(path.join(DIST, 'tokens.css'), css);
  console.log('  ✅ dist/tokens.css');

  // Clean JSON
  const cleanJson = toCleanJson(tokens);
  fs.writeFileSync(path.join(DIST, 'tokens.json'), JSON.stringify(cleanJson, null, 2));
  console.log('  ✅ dist/tokens.json');

  // Tailwind Config
  const twConfig = toTailwindConfig(tokens);
  fs.writeFileSync(path.join(DIST, 'tailwind.config.js'), twConfig);
  console.log('  ✅ dist/tailwind.config.js');

  // TypeScript Definitions
  const ts = toTypeScript(tokens);
  fs.writeFileSync(path.join(DIST, 'tokens.d.ts'), ts);
  console.log('  ✅ dist/tokens.d.ts');

  // CSS-in-JS object (for styled-components, emotion, etc)
  const cssInJs = {};
  for (const [key, value] of Object.entries(flatten(tokens))) {
    cssInJs[key.replace(/-/g, '_')] = value;
  }
  fs.writeFileSync(path.join(DIST, 'tokens.js'), `export default ${JSON.stringify(cssInJs, null, 2)};`);
  console.log('  ✅ dist/tokens.js');

  console.log('\n🎉 All token formats generated in dist/');
}

main();