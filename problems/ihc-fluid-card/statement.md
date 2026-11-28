Make a card whose sizes adapt to the screen with CSS functions instead of media queries. The checks run at two widths, **400** and **1000** pixels.

## What to match

- `.card` is `min(90%, 600px)` wide, centred with `margin: 24px auto`, with `clamp(16px, 4vw, 32px)` padding.
- `.card h2` is `clamp(1.25rem, 1rem + 2vw, 2.5rem)`, no top margin.
- `.card .sidebar` is `calc(100% - 2 * 24px)` wide.
- `.card .stat` is `max(120px, 30%)` wide.
