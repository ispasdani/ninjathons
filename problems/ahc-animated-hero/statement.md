Style a landing page's hero section with an entrance animation that respects people who prefer less motion. The HTML is given.

## Layout

- `body`: no margin, `font-family: system-ui, sans-serif`.
- `.hero`: at least **480px** tall, a grid that centres its content (`place-items: center`), centred text, white, **48px 24px** padding, and a background of `linear-gradient(135deg, #312e81, #7c3aed)`.
- `.hero h1`: **56px**, weight **800**, line height **1.1**, no margin. `.hero p`: **20px**, opacity **0.85**, at most **36ch** wide, **16px auto 28px** margin.
- `.cta`: `display: inline-block`, **14px 28px** padding, white background, colour `#4c1d95`, weight **700**, **999px** radius, no underline, and a transition on `transform` over **150ms**.

## Animation

- `@keyframes rise`: from **opacity 0** and `translateY(24px)`, to opacity 1 and `translateY(0)`.
- `.hero h1`, `.hero p` and `.cta` all use `rise` for **600ms** `ease-out` with `both` fill mode; the paragraph is delayed **120ms** and the button **240ms**, so they arrive one after another.
- Inside `@media (prefers-reduced-motion: reduce)`, turn the animation off for all three (`animation: none`).
