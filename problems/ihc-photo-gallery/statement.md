Lay out a photo gallery where some photos are bigger than others. The HTML is given; write the CSS.

## What to match

- `body`: **32px** margin, `font-family: system-ui, sans-serif`.
- `.gallery`: a grid of **4 equal columns**, rows **160px** each (`grid-auto-rows`), **8px** gap, and `grid-auto-flow: dense` so small photos fill holes left by big ones.
- `.gallery figure`: no margin, `position: relative`, `overflow: hidden`, **8px** radius.
- `.gallery img`: `display: block`, **100%** wide and tall, `object-fit: cover`.
- `.wide` spans **2 columns**; `.tall` spans **2 rows**; `.big` spans **2 columns and 2 rows**.
- `figcaption`: positioned at the **bottom** of its photo (absolute, `left: 0`, `right: 0`, `bottom: 0`), **8px 12px** padding, background `rgba(0, 0, 0, 0.55)`, white, **13px**.
