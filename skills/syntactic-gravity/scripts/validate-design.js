#!/usr/bin/env node
/**
 * validate-design.js
 * Lints HTML/CSS against Syntactic Gravity philosophy rules
 * Usage: node scripts/validate-design.js [path/to/file.html]
 */

import fs from 'fs';
import path from 'path';

const RULES = {
  // Color violations
  arbitraryHex: {
    pattern: /#[0-9a-fA-F]{3,8}/g,
    message: 'Arbitrary hex color — use design tokens',
    severity: 'error',
    ignoreIn: ['tokens.css', 'TOKENS_REFERENCE.md']
  },
  arbitraryRgb: {
    pattern: /rgba?\([^)]+\)/g,
    message: 'Arbitrary rgb/rgba — use design tokens',
    severity: 'error',
    ignoreIn: ['tokens.css']
  },

  // Spacing violations
  nonMultipleOf4: {
    pattern: /(?:margin|padding|gap|inset)[\s:-]*(\d+(?:\.\d+)?)(px|rem|em)/g,
    message: 'Spacing not multiple of 4px — use space tokens',
    severity: 'warning',
    check: (val, unit) => {
      const px = unit === 'rem' ? parseFloat(val) * 16 : parseFloat(val);
      return px % 4 !== 0;
    }
  },

  // Border radius
  arbitraryRadius: {
    pattern: /border-radius[\s:]*(\d+(?:\.\d+)?)(px|rem|em)/g,
    message: 'Arbitrary border-radius — use radius tokens (4, 8, 12, 16, 24, 32)',
    severity: 'warning',
    allowed: [4, 8, 12, 16, 24, 32],
    check: (val, unit) => {
      const px = unit === 'rem' ? parseFloat(val) * 16 : parseFloat(val);
      return ![4, 8, 12, 16, 24, 32].includes(px);
    }
  },

  // Typography
  arbitraryFontSize: {
    pattern: /font-size[\s:]*(\d+(?:\.\d+)?)(px|rem|em)/g,
    message: 'Arbitrary font-size — use type scale tokens',
    severity: 'warning',
    allowedSizes: [10.24, 12.8, 16, 20, 25, 31.25, 39, 48.8, 61, 76.3],
    check: (val, unit) => {
      const px = unit === 'rem' ? parseFloat(val) * 16 : parseFloat(val);
      return ![10.24, 12.8, 16, 20, 25, 31.25, 39, 48.8, 61, 76.3].some(s => Math.abs(px - s) < 0.5);
    }
  },

  // Focus rings
  missingFocusRing: {
    pattern: /(button|a\[href\]|input|select|textarea|\[tabindex\])/g,
    message: 'Interactive element may lack focus ring — ensure 3px Phosphor ring',
    severity: 'warning',
    contextCheck: (match, content) => {
      // Check if focus-visible or focus styles exist nearby
      const context = content.slice(Math.max(0, match.index - 200), match.index + 200);
      return !context.includes('focus-visible') && !context.includes('focus:ring') && !context.includes('focus:outline');
    }
  },

  // Motion
  nonTokenMotion: {
    pattern: /transition[\s:]*[^;]*(\d+(?:\.\d+)?)(ms|s)[^;]*cubic-bezier\(([^)]+)\)/g,
    message: 'Non-token easing — use --motion-* tokens',
    severity: 'warning',
    allowedCurves: [
      '0,0,0,1',
      '0.4,0,1,1',
      '0.4,0,0.2,1',
      '0.34,1.56,0.64,1',
      '0.68,-0.55,0.27,1.55',
      '0.175,0.885,0.32,1.275'
    ],
    check: (match) => !RULES.nonTokenMotion.allowedCurves.some(c => match[3].includes(c.replace(/ /g, '')))
  },

  // Reduced motion
  missingReducedMotion: {
    pattern: /(transition|animation|@keyframes)/g,
    message: 'Animation/transition without prefers-reduced-motion handling',
    severity: 'warning',
    contextCheck: (match, content) => {
      const before = content.slice(Math.max(0, match.index - 500), match.index);
      return !before.includes('prefers-reduced-motion');
    }
  },

  // Philosophy checks
  centeredBodyText: {
    pattern: /text-center[^"']*(?:p|div|span|section)[^"']*>/g,
    message: 'Centered body text — use left-aligned (code reading edge)',
    severity: 'warning'
  },

  phosphorOnBody: {
    pattern: /text-phosphor|color:\s*var\(--color-phosphor\)[^;]*;[^}]*font-size:\s*(?:1rem|16px)/g,
    message: 'Phosphor on body text — reserved for primary actions/indicators',
    severity: 'error'
  },

  copperOnPrimary: {
    pattern: /bg-copper|background.*copper[^;]*;[^}]*font-weight:\s*[67]00/g,
    message: 'Copper on primary button — reserved for secondary/warning',
    severity: 'error'
  },

  prismOnStatic: {
    pattern: /prism|gradient.*prism/g,
    message: 'Prism gradient on static element — only for transformation/loading/progress',
    severity: 'warning',
    contextCheck: (match, content) => {
      const context = content.slice(Math.max(0, match.index - 200), match.index + 200);
      const validContexts = ['progress', 'loading', 'skeleton', 'token-flow', 'nav-active'];
      return !validContexts.some(v => context.includes(v));
    }
  }
};

function loadFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const content = fs.readFileSync(filePath, 'utf-8');
  return { content, ext };
}

function checkRule(rule, content, filePath) {
  const violations = [];
  let match;

  while ((match = rule.pattern.exec(content)) !== null) {
    if (rule.ignoreIn?.some(ignored => filePath.includes(ignored))) continue;

    if (rule.check && !rule.check(match[1], match[2])) continue;
    if (rule.contextCheck && !rule.contextCheck(match, content)) continue;

    const line = content.slice(0, match.index).split('\n').length;
    const column = match.index - content.lastIndexOf('\n', match.index);

    violations.push({
      rule: rule.name || 'unnamed',
      message: rule.message,
      severity: rule.severity || 'warning',
      line,
      column,
      snippet: content.slice(match.index, match.index + 80).replace(/\n/g, ' ')
    });
  }

  return violations;
}

function validate(filePath) {
  const { content, ext } = loadFile(filePath);
  const allViolations = [];

  for (const [key, rule] of Object.entries(RULES)) {
    const violations = checkRule({ ...rule, name: key }, content, filePath);
    allViolations.push(...violations);
  }

  // Philosophy-specific checks for HTML
  if (ext === '.html') {
    allViolations.push(...checkPhilosophy(content, filePath));
  }

  return allViolations;
}

function checkPhilosophy(content, filePath) {
  const violations = [];

  // Check density gradient
  const sections = content.match(/<section[^>]*>/g) || [];
  const expectedOrder = ['sparse', 'medium', 'dense', 'maximum', 'sparse'];
  if (sections.length >= 5) {
    // This is a simplified check - real implementation would analyze content density
  }

  // Check for Konami code easter egg reference
  if (!content.includes('konami') && !content.includes('evil-mode')) {
    violations.push({
      rule: 'easter-egg',
      message: 'Missing Konami code easter egg (↑↑↓↓←→←→BA → Evil Mode)',
      severity: 'info',
      line: 1,
      column: 1,
      snippet: '<html>'
    });
  }

  // Check for print stylesheet
  if (!content.includes('print.css') && !content.includes('media="print"')) {
    violations.push({
      rule: 'print-styles',
      message: 'No print stylesheet — compiled artifact should print clean spec',
      severity: 'warning',
      line: 1,
      column: 1,
      snippet: '<head>'
    });
  }

  return violations;
}

function formatOutput(violations, filePath) {
  if (violations.length === 0) {
    return `✅ ${filePath} — No violations\n`;
  }

  const bySeverity = {
    error: violations.filter(v => v.severity === 'error'),
    warning: violations.filter(v => v.severity === 'warning'),
    info: violations.filter(v => v.severity === 'info')
  };

  let output = `\n📋 ${filePath} — ${violations.length} violation(s)\n`;
  output += `   ${bySeverity.error.length} errors, ${bySeverity.warning.length} warnings, ${bySeverity.info.length} info\n\n`;

  for (const [severity, items] of Object.entries(bySeverity)) {
    if (items.length === 0) continue;
    const icon = severity === 'error' ? '❌' : severity === 'warning' ? '⚠️' : 'ℹ️';
    output += `  ${icon} ${severity.toUpperCase()}:\n`;
    for (const v of items) {
      output += `    Line ${v.line}:${v.column} — ${v.message}\n`;
      output += `      ${v.snippet}\n`;
    }
    output += '\n';
  }

  return output;
}

function main() {
  const args = process.argv.slice(2);
  const targetPath = args[0] || '.';
  const files = [];

  function collect(p) {
    const stat = fs.statSync(p);
    if (stat.isDirectory()) {
      for (const f of fs.readdirSync(p)) {
        if (!f.startsWith('.') && f !== 'node_modules' && f !== 'dist') {
          collect(path.join(p, f));
        }
      }
    } else if (/\.(html|css|js|tsx?)$/.test(p)) {
      files.push(p);
    }
  }

  collect(targetPath);

  console.log(`🔍 Validating ${files.length} file(s) against Syntactic Gravity...\n`);

  let totalErrors = 0;
  let totalWarnings = 0;

  for (const file of files) {
    const violations = validate(file);
    const errors = violations.filter(v => v.severity === 'error').length;
    const warnings = violations.filter(v => v.severity === 'warning').length;
    totalErrors += errors;
    totalWarnings += warnings;
    console.log(formatOutput(violations, file));
  }

  console.log(`\n📊 Summary: ${totalErrors} errors, ${totalWarnings} warnings across ${files.length} files`);

  if (totalErrors > 0) {
    process.exit(1);
  }
}

main();