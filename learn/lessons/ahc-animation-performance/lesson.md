An animation that stutters looks worse than no animation at all. Whether it's smooth depends mostly on **which properties** you animate, and good animation also respects people who'd rather have less of it.

## How the browser draws a frame

For each frame (ideally 60 or more per second, so about 16ms each) the browser may need to:

1. **Style**: work out which CSS rules apply.
2. **Layout**: calculate every box's size and position.
3. **Paint**: fill in the pixels: text, colours, shadows.
4. **Composite**: combine painted layers onto the screen.

Animating `width`, `height`, `top`, `left` or `margin` changes layout, so the browser redoes steps 2, 3 and 4 every frame, often for the whole page. On a slow phone that's where stutter comes from.

Animating **`transform`** and **`opacity`** usually skips layout and paint: the browser moves or fades an already-painted layer, often on the GPU. That's the golden rule:

> Animate `transform` and `opacity`. Avoid animating anything that changes layout.

| Instead of animating | Animate |
|---|---|
| `left`, `top` | `transform: translate()` |
| `width`, `height` (to grow) | `transform: scale()` |
| `display` (to show and hide) | `opacity`, plus `visibility` or `pointer-events` |

Colours and shadows need a repaint but no layout. They're fine for small elements; large animated shadows can still be costly.

## will-change

`will-change: transform` hints that an element is about to animate, so the browser can promote it to its own layer in advance. Use it for elements that really animate often, not everywhere: each layer costs memory.

## Measure, don't guess

DevTools' **Performance** panel records frames and shows long ones in red, with the layout and paint work that caused them. The **Rendering** tab can flash repainted areas. When something stutters, look before you optimise.

## Reduced motion

Some people get dizzy or nauseous from motion on screen, and operating systems let them ask for less. CSS can listen:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

A blanket rule like this is a good safety net. Better still, decide per animation: keep small fades (helpful and harmless), remove big movements, parallax and autoplaying loops. Reduced motion doesn't mean no feedback; it means no unnecessary movement.

## Motion with a purpose

Good interface motion explains what happened: where a panel came from, which item was added, what changed. If an animation doesn't help people understand something, ask whether it's needed.
