Every length in CSS needs a unit, and the unit decides what the number is relative to. Picking the right one is the difference between a page that adapts gracefully and one that breaks when someone zooms in.

## Absolute: `px`

`px` is a fixed size (on high-resolution screens one CSS pixel is several physical ones, but you can ignore that). Good for things that should never scale: a 1px border, a small shadow offset.

## Relative to font size: `em` and `rem`

- **`rem`** is relative to the **root** element's (`<html>`'s) font size. With the browser default of 16px, `1.5rem` is 24px, everywhere on the page.
- **`em`** is relative to the **current element's** font size. For the `font-size` property itself, it's relative to the **parent's** font size.

```css
html { font-size: 16px; }
.card { font-size: 1.25rem; }      /* 20px */
.card small { font-size: 0.8em; }  /* 80% of 20px = 16px */
.card { padding: 1em; }            /* 1em of the card's own 20px */
```

`em` compounds: nested elements with `font-size: 0.8em` get smaller and smaller. That's useful when you *want* something to scale with its surroundings (padding on a button that grows with its text) and a trap when you don't.

**A good default:** `rem` for font sizes and most spacing, `em` for things that should track their own text.

Why not just `px` for text? People who set a larger default font size in their browser settings (often for eyesight) get bigger `rem` text; `px` text ignores their choice.

## Relative to the container: `%`

A percentage is relative to something on the parent, usually its width: `width: 50%` is half the containing block's width. (Percentage `padding` and `margin` are relative to the parent's *width*, even for top and bottom.)

## Relative to the screen: `vw`, `vh` and friends

`1vw` is 1% of the viewport's width; `1vh` is 1% of its height. `min-height: 100vh` is a classic full-screen hero. On phones, the browser's address bar slides in and out and changes the height, so newer units help: `svh` (small: bar showing), `lvh` (large: bar hidden) and `dvh` (dynamic: follows it).

## Relative to characters: `ch`

`1ch` is the width of the "0" character in the current font. `max-width: 65ch` keeps lines of text at a comfortable reading length of roughly 60 to 75 characters.

## Choosing

| For | Reach for |
|---|---|
| font sizes | `rem` |
| spacing around text | `rem` or `em` |
| widths of layout boxes | `%`, flex/grid, or `max-width` in `rem`/`ch` |
| full-screen sections | `vh` / `dvh` |
| hairlines and borders | `px` |
