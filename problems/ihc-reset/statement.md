Browsers add their own styles: margins on headings and paragraphs, bullets and padding on lists, a different font on buttons. Write a small reset so the page starts from a clean slate.

## What to match

- Every element uses `box-sizing: border-box`.
- `body`, `h1`, `p` and `ul` have **no margin**.
- The `ul` has **no padding** and **no bullets**.
- `img` is `display: block` and never wider than its container (`max-width: 100%`).
- `button` inherits its font size from the page (`font: inherit`).
- Then, on top of the reset: `body` has 24 pixels of padding, and `.stack > * + *` (every child after the first) has a 16 pixel top margin.
