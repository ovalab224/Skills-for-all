# Syntactic Gravity Design Philosophy Skill

## Description
Applies the "Syntactic Gravity" aesthetic philosophy — where code's invisible architecture becomes visible form. Enforces terminal palette, AST-structured spacing, modular type scale, and compilation-as-alchemy metaphor.

## Triggers
- User mentions: "syntactic gravity", "design philosophy", "apply the philosophy"
- File patterns: `**/landing*.html`, `**/hero*.html`, `**/pricing*.html`
- Keywords: "award-winning homepage", "museum quality", "compiled artifact"

## Instructions

When invoked, you MUST:

### 1. Load References
Read all files in `references/` to internalize:
- `tokens.json` — the single source of truth
- `color-spec.md` — color semantics and contrast rules
- `type-scale.md` — typography system
- `motion-spec.md` — animation principles

### 2. Enforce Philosophy Rules
Every design decision must trace to a philosophy tenet:

| Tenet | Enforcement |
|-------|-------------|
| **Space = AST** | All margins/padding/gaps = multiples of 4px (base unit). Nesting depth = visual hierarchy. |
| **Terminal Palette** | Only Void, Phosphor, Copper, Mercury, Prism. No arbitrary hex values. |
| **Modular Scale** | Type sizes from 1.25 ratio. Display→H1→H2→Body→Mono→Label. |
| **Density Gradient** | Sections progress: sparse → medium → dense → maximum → sparse. |
| **Craftsmanship** | Every value intentional. No "magic numbers". Sub-pixel precision on badges. |
| **Motion = Evaluation** | Hover = type-check. Click = compile. Scroll = lazy-load. |

### 3. Validate Output
Run `scripts/validate-design.js` on any produced CSS/HTML. Must pass:
- [ ] All colors from `tokens.json`
- [ ] All spacing multiples of 4px
- [ ] Type scale compliance
- [ ] `prefers-reduced-motion` respected
- [ ] Focus rings: 3px Phosphor, offset 2px
- [ ] Contrast ≥ 4.5:1 (text), ≥ 3:1 (UI)

### 4. Apply Subtle Reference
The alchemical metaphor (3 stages = tria prima, APK = Philosopher's Stone) must live in **structure only** — never explicit symbols or Latin.

## Scripts Available

| Script | Purpose | Usage |
|--------|---------|-------|
| `generate-tokens.js` | Regenerates `tokens.json` from design decisions | `node scripts/generate-tokens.js` |
| `validate-design.js` | Lints files against philosophy | `node scripts/validate-design.js <file>` |
| `theme-switcher.js` | Applies theme variants | `node scripts/theme-switcher.js evil-mode` |

## Output Expectations
- CSS Custom Properties (not Tailwind config)
- Vanilla JS modules (no framework runtime)
- Self-hosted WOFF2 fonts
- WebGL shaders for atmosphere
- Three.js only for 3D artifacts (Artifact3D, Keystore3D, LanguageConstellation)