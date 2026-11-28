Make a card grid that fits as many columns as there's room for, checked at **420** and **1000** pixels wide.

## What to match

- `body` has a **24px** margin and no fixed width.
- `.cards` is a grid whose columns are `repeat(auto-fit, minmax(180px, 1fr))` with a **16px** gap.
- `.card` has **16px** padding, background `#f1f5f9` and **8px** radius.
- `.card img` fills the card's width (`width: 100%`), is `display: block`, is **96px** tall with `object-fit: cover`, and has **6px** radius.
