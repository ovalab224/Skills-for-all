# Color Specification — Syntactic Gravity

## Palette Semantics

| Token | Hex | Role | Meaning |
|-------|-----|------|---------|
| **Void** | `#03070C` | Background root | The editor at 2 AM. Absolute zero. All surfaces derive from this. |
| **Void Elevated** | `#0A141F` | Cards, modals | One scope level up. `rgba(255,255,255,0.03)` over Void. |
| **Phosphor** | `#00FF88` | Success, active, focus | Passing test. Live indicator. Primary action. The alchemist's fire. |
| **Copper** | `#D47A2A` | Warning, pending, secondary | Deprecated API. Build queued. The crucible's glow. |
| **Mercury** | `#A8B2C0` | Body text, muted | Comments explaining *why*. Secondary information. |
| **Mercury Dim** | `#6B7A8C` | Placeholders, disabled | Faded comments. Inactive states. |
| **Prism** | Gradient | Transformation, loading | Token flow between stages. The rainbow body. |

## Prism Gradient Stops
```css
--prism: linear-gradient(135deg, #00FF88 0%, #D47A2A 33%, #7C3AED 66%, #00D4FF 100%);
```
**Usage**: Progress bars, loading states, active nav underline, token flow visualization. Never on static text.

## Border System
```css
--border: rgba(255,255,255,0.06);        /* Hairline between scopes */
--border-focus: #00FF88;                 /* Focus ring, active boundaries */
```

## Contrast Ratios (Against Void `#03070C`)

| Foreground | Ratio | WCAG | Use Case |
|------------|-------|------|----------|
| Phosphor `#00FF88` | 7.2:1 | AAA | Primary actions, live indicators, focus rings |
| Copper `#D47A2A` | 5.8:1 | AA | Warnings, secondary actions |
| Mercury `#A8B2C0` | 9.1:1 | AAA | Body text, descriptions |
| Mercury Dim `#6B7A8C` | 4.6:1 | AA | Placeholders, disabled text |
| White `#FFFFFF` | 15.3:1 | AAA | Headlines, display text |

## `prefers-contrast: more` Mappings

| Base Token | High Contrast Override |
|------------|------------------------|
| Void | `#000000` |
| Void Elevated | `#0A0A0A` |
| Phosphor | `#00FF00` |
| Copper | `#FFAA00` |
| Mercury | `#FFFFFF` |
| Mercury Dim | `#CCCCCC` |

## Usage Rules

1. **Prism gradient ONLY** on transformation/loading states (progress, token flow, active nav)
2. **Phosphor** = primary CTA, success, live, focus
3. **Copper** = warning, pending, secondary CTA
4. **Mercury** = body copy, secondary labels
5. **Mercury Dim** = placeholders, timestamps, disabled
6. **Void** = page background
7. **Void Elevated** = cards, modals, dropdowns
8. **Border** = scope dividers (cards, table rows, sections)
9. **Border Focus** = focus rings, active nav, selected state

## Dark Mode Only
This philosophy assumes dark-first. No light mode tokens defined. If light mode needed, invert the semantic mapping (Void → White, Phosphor → Dark Green, etc.) — not a simple color swap.