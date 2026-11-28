---
name: motion-design
description: Add purposeful, accessible motion to web interfaces (transitions, micro-interactions, page and list animations) with CSS or a motion library. Use when asked for animations, transitions, micro-interactions, a more fluid or premium feel, or when reviewing existing animations for performance or accessibility.
---

# Motion design

Motion explains change (where something came from, what changed, what to do next). If it does not explain, remove it.

## Timing

| Use | Duration | Easing |
|---|---|---|
| Press, hover, toggle | 80–120 ms | `ease-out` |
| Small element enters/leaves | 150–220 ms | enter `cubic-bezier(0.2, 0, 0, 1)`, exit `cubic-bezier(0.4, 0, 1, 1)` |
| Panel, sheet, page | 250–350 ms | `cubic-bezier(0.2, 0, 0, 1)` |
| Never | > 500 ms for UI feedback | |

Exits are faster than entrances. Stagger lists by 20–40 ms, maximum ~6 items.

## Performance

- Animate only `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, `box-shadow` or `filter` on large areas.
- `will-change` only during the animation, never globally.
- Prefer CSS transitions and the View Transitions API; use a library (Motion/Framer Motion) only for gestures, layout animations or orchestration the project already depends on.
- Check with the browser's performance panel: no long tasks or layout shifts caused by the animation.

## Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```

- Nothing essential depends on motion; no flashing more than 3 times per second; no auto-playing motion longer than 5 s without a pause control.
- Focus must not be lost or moved by an animation.

## Patterns

- Button press: `transform: scale(0.98)` for 80 ms.
- Skeleton shimmer for loading content; fade content in at 150 ms when it arrives.
- Bottom sheet: translateY(100%) → 0 at 300 ms, backdrop opacity 0 → 0.4.
- Success: a check mark drawn with `stroke-dashoffset` in 250 ms, then the next step.
