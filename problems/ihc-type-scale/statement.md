Size a page's text with relative units so it all scales from one number.

## What to match

- The root font size (`html`) is **18px**. Everything else is relative to it:
- `h1` is **2.5rem**, `h2` is **1.5rem**, `p` is **1rem**.
- `.note` (inside a `p`) is **0.75em**, so it's three quarters of its paragraph.
- `.card` is **50%** of the body's width, with **1.5rem** of padding.
- `.measure` is at most **30ch** wide.
- `h1`, `h2` and `p` have no margin except a **0.5em** bottom margin.
- `body` has no margin and is **800px** wide.
