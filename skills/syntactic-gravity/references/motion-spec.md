# Motion Specification — Syntactic Gravity

## Core Principle
**Motion = Evaluation**
Every animation mirrors a developer action:
- Hover → Type-check
- Click → Compile
- Scroll → Lazy-load
- Focus → Scope-enter
- Load → Parse

## Duration Scale (Multiples of 50ms)

| Token | Value | Use Case |
|-------|-------|----------|
| `--dur-instant` | 0ms | State flips, boolean toggles |
| `--dur-fast` | 100ms | Tooltip show, badge pulse |
| `--dur-base` | 200ms | Card hover, button press, link underline |
| `--dur-slow` | 400ms | Modal enter, drawer slide, accordion |
| `--dur-spring` | 300ms | Button active scale, card lift |
| `--dur-bounce` | 500ms | Success checkmark, metric counter |
| `--dur-elastic` | 600ms | Logo spin, easter egg |
| `--dur-ambient` | 20s | Background float, particle drift |

## Easing Curves

| Token | Curve | Feel | Use Case |
|-------|-------|------|----------|
| `--ease-instant` | `cubic-bezier(0, 0, 0, 1)` | Immediate | Reduced motion, state flips |
| `--ease-fast` | `cubic-bezier(0.4, 0, 1, 1)` | Quick exit | Tooltip hide, toast dismiss |
| `--ease-base` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard | **Default** for all transitions |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Overshoot | Button press, card hover lift |
| `--ease-bounce` | `cubic-bezier(0.68, -0.55, 0.27, 1.55)` | Playful | Counter finish, success icon |
| `--ease-elastic` | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | Wobble | Easter eggs, logo spin |
| `--ease-ambient` | `linear` | Endless | Particle float, gradient shift |

## Composite Motion Tokens
```css
--motion-instant: 0ms cubic-bezier(0, 0, 0, 1);
--motion-fast: 100ms cubic-bezier(0.4, 0, 1, 1);
--motion-base: 200ms cubic-bezier(0.4, 0, 0.2, 1);
--motion-slow: 400ms cubic-bezier(0.4, 0, 0.2, 1);
--motion-spring: 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
--motion-bounce: 500ms cubic-bezier(0.68, -0.55, 0.27, 1.55);
--motion-elastic: 600ms cubic-bezier(0.175, 0.885, 0.32, 1.275);
--motion-ambient: 20s linear;
```

## Component Motion Map

| Component | State Change | Motion Token | Details |
|-----------|--------------|--------------|---------|
| Button | hover | `--motion-base` | `background-color`, `transform: translateY(-1px)` |
| Button | active | `--motion-spring` | `scale(0.98)`, inset shadow |
| Button | focus | `--motion-fast` | 3px Phosphor ring |
| Card | hover | `--motion-base` | `translateY(-4px)`, shadow elevation |
| Card | focus | `--motion-fast` | 3px Phosphor ring |
| Link | hover | `--motion-base` | `text-underline-offset: 4px` |
| Modal | enter | `--motion-slow` | `fade-in + zoom-in-95 + slide-up` |
| Modal | exit | `--motion-fast` | `fade-out + zoom-out-95` |
| Drawer | enter | `--motion-slow` | `slide-in-from-right` |
| Drawer | exit | `--motion-base` | `slide-out-to-right` |
| Accordion | open | `--motion-base` | `max-height` + `fade-in` |
| Accordion | close | `--motion-base` | `max-height` + `fade-out` |
| Tooltip | show | `--motion-fast` | `fade-in + scale-in-95` |
| Tooltip | hide | `--motion-instant` | `display: none` |
| Toast | enter | `--motion-spring` | `slide-in-from-bottom + fade-in` |
| Toast | exit | `--motion-base` | `fade-out + slide-down` |
| Tab | activate | `--motion-base` | Indicator `translateX` |
| Dropdown | open | `--motion-base` | `fade-in + scale-in-95 + slide-up-2` |
| Progress | change | `--motion-slow` | Width transition |
| Counter | increment | `--motion-bounce` | Number morph |
| Spinner | rotate | `--motion-ambient` | 20s linear infinite |
| Particle | float | `--motion-ambient` | Perlin noise velocity |
| Gradient | shift | `--motion-ambient` | 8s ease infinite |

## Keyframe Library

```css
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fade-out {
  from { opacity: 1; }
  to { opacity: 0; }
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slide-down {
  from { opacity: 1; transform: translateY(0); }
  to { opacity: 0; transform: translateY(8px); }
}

@keyframes slide-in-from-right {
  from { opacity: 0; transform: translateX(24px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes slide-out-to-right {
  from { opacity: 1; transform: translateX(0); }
  to { opacity: 0; transform: translateX(24px); }
}

@keyframes slide-in-from-bottom {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes zoom-in-95 {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes zoom-out-95 {
  from { opacity: 1; transform: scale(1); }
  to { opacity: 0; transform: scale(0.95); }
}

@keyframes scale-in-95 {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes pulse-ring {
  0% { transform: scale(0.8); opacity: 1; }
  100% { transform: scale(2.4); opacity: 0; }
}

@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-12px) rotate(2deg); }
}

@keyframes blink {
  50% { opacity: 0; }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

## Reduced Motion (`prefers-reduced-motion: reduce`)

```css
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

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  .ambient-bg,
  .particles,
  .gradient-mesh {
    display: none;
  }

  .live-indicator::after {
    animation: none;
  }

  .counter {
    animation: none;
  }

  .terminal-streaming {
    /* Show final state immediately */
  }
}
```

## High Contrast (`prefers-contrast: more`)

```css
@media (prefers-contrast: more) {
  :root {
    --color-border: rgba(255,255,255,1);
    --shadow-focus: 0 0 0 4px #00FF88;
    --dur-spring: 100ms;
  }

  .card:hover {
    border: 2px solid var(--color-phosphor);
  }

  .btn-primary:hover {
    background: var(--color-phosphor);
    color: var(--color-void);
  }
}
```

## Scroll-Triggered Animations

```javascript
// IntersectionObserver defaults
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -10% 0px',
  threshold: 0.1
};

// Section reveal
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      sectionObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Counter animation
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { ...observerOptions, threshold: 0.5 });
```

```css
.section {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 400ms var(--ease-base),
              transform 400ms var(--ease-base);
}

.section.revealed {
  opacity: 1;
  transform: translateY(0);
}

.counter {
  /* Animated via JS */
}
```

## Performance Budget

| Metric | Target |
|--------|--------|
| Animation frame time | < 16.67ms (60fps) |
| GPU memory (particles) | < 50MB |
| Main thread (animation) | < 2ms/frame |
| Layout shifts from animation | 0 |
| Reduced motion toggle latency | < 50ms |

## Testing Checklist

```
☐ All transitions use --motion-* tokens
☐ No raw `transition: all` or `cubic-bezier` in component CSS
☐ prefers-reduced-motion tested (Chrome DevTools → Rendering)
☐ prefers-contrast:more tested
☐ Focus ring visible on all interactive elements
☐ No layout shift on hover/focus
☐ Scroll animations respect rootMargin
☐ Counters animate from 0 to value
☐ Toast stack doesn't cause layout thrashing
☐ Modal trap focus on open, restore on close
```