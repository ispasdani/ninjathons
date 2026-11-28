A slide-out menu currently animates `left` and `width`, which forces the browser to recalculate layout on every frame. Rewrite it to animate only **`transform`** and **`opacity`**, which the browser can hand to the GPU.

## What to match

- `.drawer`: `position: fixed`, `top: 0`, `left: 0`, `bottom: 0`, **280px** wide, white, **24px** padding, a `4px 0 24px rgba(0, 0, 0, 0.15)` shadow.
- When closed (no `open` class) it's moved fully off-screen with `transform: translateX(-100%)`; when `.drawer.open`, `transform: none`.
- It transitions **`transform` over 250ms** with `cubic-bezier(0.2, 0, 0, 1)`, and nothing else.
- `.scrim` covers the page (`position: fixed; inset: 0`), background `rgba(0, 0, 0, 0.4)`, `opacity: 0` and `pointer-events: none` when closed, transitioning **`opacity` over 250ms** `linear`. `.scrim.open` has `opacity: 1` and `pointer-events: auto`.
- In the page the drawer and scrim are **open**.
