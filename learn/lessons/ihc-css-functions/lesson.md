CSS values aren't just fixed numbers. A handful of functions let you compute them, mix units and set limits, and they replace a surprising number of media queries.

## calc()

`calc()` does arithmetic, and the operands can use **different units**:

```css
.sidebar { width: calc(100% - 240px); }
.hero { min-height: calc(100vh - var(--header-height)); }
.grid { gap: calc(1rem + 1vw); }
```

Spaces around `+` and `-` are required (`calc(100%-2px)` is invalid). `*` and `/` need one side to be a plain number.

## min() and max()

`min()` picks the **smallest** value, `max()` the **largest**:

```css
.container { width: min(90%, 1100px); }  /* 90% wide, but never above 1100px */
.button { width: max(120px, 25%); }      /* a quarter wide, but never below 120px */
```

The first line replaces the old pair `width: 90%; max-width: 1100px;` with one declaration. Read `min()` as "at most" and `max()` as "at least", which feels backwards at first.

## clamp()

`clamp(minimum, preferred, maximum)` uses the preferred value, kept between the limits:

```css
h1 { font-size: clamp(1.75rem, 1rem + 3vw, 3rem); }
.section { padding: clamp(16px, 5vw, 64px); }
```

This is **fluid typography**: the heading grows smoothly with the viewport width (that's the `vw` part) but never gets smaller than 1.75rem or bigger than 3rem. Mixing a `rem` into the preferred value (`1rem + 3vw` rather than `4vw` alone) keeps it responding when people zoom, which pure `vw` text doesn't.

## Other functions you've met or will meet

- `var(--name)`: reads a custom property (next lesson).
- `rgb()`, `hsl()`, `oklch()`: colours. `color-mix(in srgb, red 30%, white)` mixes two.
- `url()`: files.
- `repeat()` and `minmax()`: grid tracks (in the grid lessons).

They all nest: `clamp(1rem, calc(0.8rem + 1vw), var(--max-size))` is perfectly valid.
