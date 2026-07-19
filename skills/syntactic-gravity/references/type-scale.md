# Type Scale — Syntactic Gravity

## Modular Scale

**Ratio**: 1.25 (Major Third)  
**Base**: 1rem = 16px  
**Formula**: `size(n) = base * ratio^n`

| Step | Calculation | Rem | Px | Token | Use Case |
|------|-------------|-----|-----|-------|----------|
| -2 | 16 / 1.25² | 0.64rem | 10.24 | — | Legal, copyright |
| -1 | 16 / 1.25 | 0.8rem | 12.8 | `label` | Labels, badges, timestamps, mono UI |
| 0 | 16 × 1 | 1rem | 16 | `body` | Body copy, inputs, buttons |
| 1 | 16 × 1.25 | 1.25rem | 20 | `lead` | Lead paragraphs, large descriptions |
| 2 | 16 × 1.25² | 1.5625rem | 25 | `h3` | Section sub-headings |
| 3 | 16 × 1.25³ | 1.953rem | 31.25 | `h2` | Section titles |
| 4 | 16 × 1.25⁴ | 2.44rem | 39 | `h1` | Page titles, hero sub |
| 5 | 16 × 1.25⁵ | 3.05rem | 48.8 | `display-sm` | Small displays |
| 6 | 16 × 1.25⁶ | 3.81rem | 61 | `display` | Hero headlines |

## Responsive Clamping

```css
:root {
  --text-label: 0.75rem;                           /* 12px fixed */
  --text-body: 1rem;                               /* 16px fixed */
  --text-mono: 0.875rem;                           /* 14px fixed */
  --text-h3: 1.25rem;                              /* 20px fixed */
  --text-h2: 1.75rem;                              /* 28px fixed */
  --text-h1: clamp(2.25rem, 5vw, 4rem);           /* 36-64px */
  --text-display: clamp(3rem, 8vw, 7rem);         /* 48-112px */
}
```

## Font Stacks

```css
:root {
  /* Display — Space Grotesk */
  --font-display: "Space Grotesk", "IBM Plex Sans", system-ui, sans-serif;
  --font-display-weight: 700;
  --font-display-tracking: -0.02em;
  --font-display-line-height: 1.05;

  /* Headings — Space Grotesk */
  --font-heading: "Space Grotesk", "IBM Plex Sans", system-ui, sans-serif;
  --font-heading-weight: 600;
  --font-heading-tracking: -0.01em;
  --font-heading-line-height: 1.15;

  /* Body — IBM Plex Sans */
  --font-body: "IBM Plex Sans", system-ui, sans-serif;
  --font-body-weight: 400;
  --font-body-tracking: 0;
  --font-body-line-height: 1.7;

  /* Mono — JetBrains Mono */
  --font-mono: "JetBrains Mono", "SF Mono", "Fira Code", monospace;
  --font-mono-weight: 400;
  --font-mono-tracking: 0;
  --font-mono-line-height: 1.6;

  /* Labels — JetBrains Mono */
  --font-label: "JetBrains Mono", monospace;
  --font-label-weight: 500;
  --font-label-tracking: 0.12em;
  --font-label-line-height: 1.4;
  --font-label-transform: uppercase;
}
```

## Font Loading

```css
/* Preload critical fonts */
<link rel="preload" as="font" type="font/woff2" 
  href="/fonts/space-grotesk-700.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" 
  href="/fonts/ibm-plex-sans-400.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" 
  href="/fonts/jetbrains-mono-400.woff2" crossorigin>

/* @font-face with size-adjust for fallback matching */
@font-face {
  font-family: "Space Grotesk";
  src: url("/fonts/space-grotesk-700.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
  size-adjust: 102.3%; /* Matches system-ui fallback */
  ascent-override: 90%;
  descent-override: 25%;
  line-gap-override: 0%;
}

@font-face {
  font-family: "IBM Plex Sans";
  src: url("/fonts/ibm-plex-sans-400.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
  size-adjust: 100.5%;
}

@font-face {
  font-family: "JetBrains Mono";
  src: url("/fonts/jetbrains-mono-400.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
  size-adjust: 94.2%;
}
```

## Weights Available (Self-Hosted)

| Family | Weights |
|--------|---------|
| Space Grotesk | 400, 500, 600, 700 |
| IBM Plex Sans | 300, 400, 500, 600 |
| JetBrains Mono | 400, 500, 600 |

## Component Type Assignments

| Component | Font | Size | Weight | Line-height | Tracking |
|-----------|------|------|--------|-------------|----------|
| Hero display | Display | `--text-display` | 700 | 1.05 | -0.02em |
| Hero sub | Body | `clamp(1.125rem, 2.5vw, 1.5rem)` | 400 | 1.6 | 0 |
| Section label | Label | `--text-label` | 500 | 1.4 | 0.12em |
| Section title (H2) | Heading | `--text-h2` | 600 | 1.15 | -0.01em |
| Section subtitle | Body | `--text-lead` | 400 | 1.6 | 0 |
| Card title | Heading | `--text-h3` | 600 | 1.25 | 0 |
| Card body | Body | `--text-body` | 400 | 1.6 | 0 |
| Button | Label | `--text-label` | 600 | 1.4 | 0.05em |
| Input label | Label | `--text-label` | 500 | 1.4 | 0.12em |
| Input value | Body | `--text-body` | 400 | 1.6 | 0 |
| Terminal | Mono | `--text-mono` | 400 | 1.6 | 0 |
| Code inline | Mono | `0.875em` | 400 | 1.6 | 0 |
| Badge | Label | `--text-label` | 500 | 1.4 | 0.12em |
| Table header | Label | `--text-label` | 500 | 1.4 | 0.12em |
| Table cell | Body | `--text-body` | 400 | 1.6 | 0 |
| Price | Display | `--text-h1` | 700 | 1.05 | -0.02em |
| Counter | Mono | `--text-h1` | 700 | 1.05 | 0 |
| Footer link | Label | `--text-label` | 500 | 1.4 | 0.12em |
| Footer copyright | Mono | `--text-label` | 400 | 1.4 | 0 |

## Tabular Figures

```css
/* All numbers in UI use tabular lining figures */
.tabular-nums {
  font-variant-numeric: tabular-nums lining-nums;
}

/* Applied globally to: prices, counters, metrics, timestamps, version numbers */
```

## Text Gradient Utility (Rare)

```css
.gradient-text {
  background: var(--prism);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 5s ease infinite;
}
```
**Use only on**: Hero "APK" word, active nav indicator. Never on body copy.

## Print Stylesheet Adjustments

```css
@media print {
  :root {
    --text-display: 2.5rem;
    --text-h1: 2rem;
    --text-h2: 1.5rem;
    --font-display: Georgia, serif;
    --font-heading: Georgia, serif;
    --font-body: Georgia, serif;
  }
  .gradient-text {
    -webkit-text-fill-color: initial;
    background: none;
    color: #000;
  }
}
```

## Validation Rules

- [ ] All font-size values use CSS custom properties
- [ ] No arbitrary `rem`/`px` values in component CSS
- [ ] `font-family` uses token variables
- [ ] Tabular nums on ALL numbers
- [ ] `font-display: swap` on all `@font-face`
- [ ] `size-adjust` tuned for fallback matching
- [ ] Preload hints for critical weights
- [ ] Print stylesheet tested