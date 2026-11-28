This article page was built for one screen size: fixed widths everywhere. Make it fluid so it works from a small phone (360px) to a desktop (1000px), without media queries.

## What to match

- `body`: no margin.
- `.article`: **90%** of the width but never wider than **680px** (use `width` with `max-width`, or `min()`), centred with auto side margins, **24px** top and bottom padding.
- `.article img`: block-level, **100%** wide, `height: auto`.
- `.article p`: `line-height: 1.6`.
- `.pullquote`: **80%** of the article's width, centred with auto margins, **1.25em** font size, italic, a **4px solid** `#f59e0b` left border and **16px** left padding.
- `pre`: never wider than its container (`max-width: 100%`) and scrolls sideways when the code is too long (`overflow-x: auto`).
