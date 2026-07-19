# Component Compliance Checklist — Syntactic Gravity

Every component must pass ALL checks before merge.

## Universal Requirements

| Check | Rule | Verification |
|-------|------|--------------|
| ☐ Colors | Only tokens from `tokens.json` | `grep -r '#[0-9a-f]\{6\}' --include="*.css"` |
| ☐ Spacing | Multiples of 4px only | `grep -E '(margin|padding|gap).*[0-9]+(px\|rem)'` |
| ☐ Radius | 4, 8, 12, 16, 24, 32 only | `grep -E 'border-radius.*[0-9]+'` |
| ☐ Type scale | Sizes from modular scale | `grep -E 'font-size.*[0-9]+'` |
| ☐ Motion | `--motion-*` tokens only | `grep -E 'transition|animation'` |
| ☐ Reduced motion | `@media (prefers-reduced-motion)` | Present in component CSS |
| ☐ Focus ring | 3px Phosphor, offset 2px | `:focus-visible { outline: 3px solid var(--color-phosphor); outline-offset: 2px; }` |
| ☐ Contrast | ≥ 4.5:1 text, ≥ 3:1 UI | axe-core / Lighthouse |
| ☐ Tabular nums | `font-variant-numeric: tabular-nums` | On all numbers |
| ☐ Font stack | Token variables only | `font-family: var(--font-*)` |
| ☐ Print styles | `@media print` block | Component prints cleanly |
| ☐ Dark mode only | No light-mode tokens | — |

---

## Component Specs

### Button
```
Variants: primary, secondary, ghost, danger
Sizes: sm (32px), md (40px), lg (48px)
States:
  ☐ Default
  ☐ Hover: translateY(-2px), shadow-elevate
  ☐ Active: scale(0.98), shadow-inset
  ☐ Focus: 3px Phosphor ring, offset 2px
  ☐ Disabled: opacity-50, cursor-not-allowed
  ☐ Loading: spinner, disabled
Interactions:
  ☐ Keyboard: Enter/Space triggers click
  ☐ Reduced motion: instant transitions
```

### Card
```
Variants: elevated, outlined, glass
States:
  ☐ Default
  ☐ Hover: translateY(-4px), shadow-elevate-high
  ☐ Interactive (link): hover + focus ring
  ☐ Selected: border-phosphor, bg-phosphor/5
Content:
  ☐ Image/Icon: radius-md, Phosphor accent
  ☐ Title: H3, heading font
  ☐ Body: body text, Mercury
  ☐ Footer: label text, Mono
```

### Input / Textarea / Select
```
States:
  ☐ Default: border-border, bg-void
  ☐ Hover: border-mercury-dim
  ☐ Focus: border-phosphor, ring-phosphor
  ☐ Error: border-error, ring-error
  ☐ Disabled: opacity-50, cursor-not-allowed
  ☐ Filled: label floats (if floating label)
Accessibility:
  ☐ Label associated (for/id)
  ☐ Error message linked (aria-describedby)
  ☐ Required indicator (aria-required)
  ☐ Reduced motion: instant focus ring
```

### Badge
```
Variants: phosphor, copper, mercury, prism
Sizes: sm (20px), md (24px)
  ☐ phosphor: bg-phosphor/15, text-phosphor
  ☐ copper: bg-copper/15, text-copper
  ☐ mercury: bg-mercury/15, text-mercury
  ☐ prism: bg-prism (gradient), text-white
  ☐ Tabular nums on counts
```

### Terminal
```
  ☐ Font: JetBrains Mono, 12px, lh-1.6
  ☐ Background: void (#0B0F17)
  ☐ Border: border-border, radius-lg
  ☐ Header: dots (red, yellow, green), title Mercury
  ☐ ANSI colors:
    - Success: Phosphor
    - Warning: Copper
    - Error: #FF4444
    - Info: Mercury
    - Muted: Mercury-dim
  ☐ Cursor: blink 1s step-end, Phosphor
  ☐ Selection: Phosphor/30
  ☐ Scrollbar: Mercury-dim track, Mercury thumb
  ☐ Reduced motion: static cursor
```

### Table
```
  ☐ Header: Label font, Mercury, sticky top
  ☐ Cells: Body font, tabular-nums
  ☐ Row hover: bg-phosphor/5
  ☐ Row selected: bg-phosphor/10, border-l-phosphor
  ☐ Sortable: Phosphor arrow indicator
  ☐ Horizontal scroll on mobile
  ☐ Focusable rows (tabindex=0)
```

### Dialog / Modal / Sheet
```
  ☐ Portal to body
  ☐ Focus trap (Tab cycles within)
  ☐ ESC closes
  ☐ Click overlay closes
  ☐ Focus returns to trigger on close
  ☐ Enter: zoom-in-95 + fade (motion-slow)
  ☐ Exit: zoom-out-95 + fade (motion-base)
  ☐ Scroll lock on body
  ☐ Reduced motion: instant
```

### Tooltip / Popover
```
  ☐ 4px offset from trigger
  ☐ Phosphor bg, Mercury text
  ☐ Arrow indicator
  ☐ Enter: fade+slide (motion-fast)
  ☐ Exit: fade (motion-instant)
  ☐ Hover delay: 200ms show, 100ms hide
  ☐ Click outside dismisses (popover)
  ☐ Reduced motion: instant
```

### Accordion
```
  ☐ Single or multiple open
  ☐ Chevron rotates 45deg (motion-base)
  ☐ Height animation (motion-base, ease-base)
  ☐ Focus ring on summary
  ☐ Keyboard: Enter/Space toggles
  ☐ Reduced motion: instant height
```

### Toast
```
  ☐ Position: bottom-right (configurable)
  ☐ Stack: 20px gap, max 5
  ☐ Enter: slide-right + bounce (motion-bounce)
  ☐ Auto-dismiss: 5s (configurable)
  ☐ Hover: pauses timer
  ☐ Action button: ghost variant
  ☐ Reduced motion: instant
```

### Navigation
```
  ☐ Logo: SVG, 32x32, Phosphor accent
  ☐ Links: Label font, Mercury → Phosphor hover
  ☐ Active: Phosphor, underline-offset-4
  ☐ Mobile: Sheet (motion-slow)
  ☐ Focus ring: 3px Phosphor
  ☐ Reduced motion: instant mobile sheet
```

### Hero Artifact (3D APK)
```
  ☐ Three.js or CSS 3D
  ☐ Float: 6s ease-in-out, -8px Y, 2deg X, -3deg Y
  ☐ Phosphor edge highlight (top-left)
  ☐ Keystore deboss on back face
  ☐ Click → download sample / confetti
  ☐ Konami code → Evil Mode (red/black theme)
  ☐ Reduced motion: static, no float
```

### Context Engine (Live Terminal)
```
  ☐ Real ANSI streaming (pre-recorded loop)
  ☐ WebSocket simulation acceptable
  ☐ Syntax highlighted JSON
  ☐ Auto-scroll, pause on hover
  ☐ Copy button (Phosphor check on success)
  ☐ Reduced motion: static final frame
```

### Language Constellation
```
  ☐ Canvas/WebGL, 200 nodes max
  ☐ Clusters by paradigm
  ☐ Hover → expand labels
  ☐ Click → filter hero editor
  ☐ Search input → highlight nodes
  ☐ Fallback: static SVG
  ☐ Reduced motion: static
```

---

## Page-Level Checks

### Landing Page
```
☐ Density gradient: Hero(sparse) → Features(med) → AI(dense) → Pricing(max) → CTA(sparse)
☐ 4px baseline grid throughout
☐ All sections have section-label (Mono, Copper, // section-name)
☐ Hero: Editor left (60%), Terminal+Artifact right (40%)
☐ Metrics bar: 4 counters, tabular nums, Phosphor
☐ Comparison table: InCoder column Phosphor bg
☐ Pricing: 4 equal columns, spec-sheet layout
☐ FAQ: native <details>, Mono summary
☐ CTA: full viewport, shader bg, single primary button
☐ Footer: Mono links, self-referential copyright
☐ Konami code works
☐ Print stylesheet outputs spec doc
```

### Performance
```
☐ LCP < 2.0s
☐ CLS < 0.05
☐ TBT < 150ms
☐ JS < 80KB gzipped
☐ CSS < 20KB gzipped
☐ Fonts WOFF2, preloaded, size-adjusted
☐ Images WebP/AVIF, responsive, lazy
☐ Service Worker caches static
```

### Accessibility
```
☐ WCAG 2.1 AA
☐ Semantic landmarks (header, main, footer, nav, section)
☐ Heading hierarchy (h1→h2→h3)
☐ Skip link (first focusable)
☐ Focus order = visual order
☐ ARIA labels on icon-only buttons
☐ Live regions for dynamic content
☐ Color not sole indicator
☐ Touch targets ≥ 44×44px
☐ Zoom to 200% works
```

---

## CI Integration

```yaml
# .github/workflows/design-lint.yml
name: Design Lint
on: [push, pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: node scripts/validate-design.js .
      - run: npx playwright test --project=chromium
      - run: npx lighthouse-ci --budget-path=./lighthouse-budget.json
```

---

## Quick Reference Card

```
COLORS          SPACING         TYPOGRAPHY        MOTION
─────────────────────────────────────────────────────────────
Void            0, 4, 8, 12     Display  clamp(3rem,8vw,7rem)  Instant  0ms
Phosphor        16, 24, 32      H1       clamp(2.25rem,5vw,4rem)  Fast    100ms
Copper          48, 64, 96      H2       1.75rem              Base    200ms
Mercury         128             Body     1rem                 Slow    400ms
Prism (grad)    —               Mono     0.875rem             Spring  300ms
                                         Label    0.75rem            Bounce  500ms

RADIUS          FOCUS           REDUCED MOTION
─────────────────────────────────────────────────────────────
4, 8, 12, 16    3px Phosphor    All durations → 0.01ms
24, 32          offset 2px      Animations → 1 iter
                ring offset     Transitions → 0.01ms
                                    Ambient → hidden
```

**When in doubt**: *Does this reflect the structure of code? Does it feel compiled? Does it earn trust?*