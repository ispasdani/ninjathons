Write a **mobile-first** layout: base styles for small screens, then `min-width` media queries that add to them. Checked at **400**, **800** and **1200** pixels.

## Base (all screens)

- `body`: no margin, `font-family: system-ui, sans-serif`.
- `.site-header`: **16px** padding, background `#0f172a`, white text. `.site-header nav` is **hidden** (`display: none`) and `.menu-button` is shown.
- `.layout`: a grid with a single column and a **16px** gap, **16px** padding.
- `.sidebar`: background `#f1f5f9`, **16px** padding.

## From 700px wide

- `.site-header` is a flex row with items spread apart and vertically centred; `nav` is shown as a flex row with a **20px** gap; `.menu-button` is hidden.
- `.layout` has two columns: `1fr 240px` (content, then sidebar).

## From 1100px wide

- `.layout` is **1080px** wide at most, centred, with three columns `200px 1fr 240px`: the `.toc` moves into the first column (it's after the content in the HTML, so place it with `grid-column: 1` and `grid-row: 1`). Below 1100px the `.toc` is hidden.
