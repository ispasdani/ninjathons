The interesting part of grid is how you size the tracks. Mixing fixed, flexible and content-based sizes is what lets one declaration describe a whole layout.

## Track sizes

| Size | Means |
|---|---|
| `200px`, `10rem` | fixed |
| `25%` | a share of the container (gaps aren't subtracted, so percentages plus gaps can overflow) |
| `1fr` | a share of the **free space** left after everything else |
| `auto` | fits the content, and soaks up spare space if there's no `fr` track |
| `min-content` / `max-content` | as narrow / as wide as the content can be |

`fr` is the one to understand. The browser first gives fixed tracks their size, subtracts the gaps, and shares what's left between the `fr` tracks in proportion:

```css
grid-template-columns: 200px 1fr 2fr;
```

In a 700px container with 12px gaps: 700 − 200 − 24 = 476px is free. `1fr` gets a third (about 159px) and `2fr` two thirds (about 317px).

## repeat()

```css
grid-template-columns: repeat(4, 1fr);           /* 1fr 1fr 1fr 1fr */
grid-template-columns: 240px repeat(2, 1fr 2fr); /* patterns repeat too */
```

## minmax()

`minmax(min, max)` sizes a track between two limits:

```css
grid-template-columns: minmax(200px, 300px) 1fr;
grid-auto-rows: minmax(100px, auto);
```

A catch with `1fr`: it's really `minmax(auto, 1fr)`, so a column won't shrink below its longest word or widest image. If a long URL is breaking your layout, `minmax(0, 1fr)` lets the column shrink.

## Explicit and implicit tracks

Tracks you define with `grid-template-columns` and `grid-template-rows` form the **explicit** grid. If there are more items than cells, the browser adds **implicit** tracks to hold them, sized by `grid-auto-rows` (or `grid-auto-columns`):

```css
.calendar {
  grid-template-rows: 48px;   /* a header row */
  grid-auto-rows: 120px;      /* every row the items need after that */
}
```

`grid-auto-flow: column` makes extra items create new **columns** instead of rows, which is handy for horizontally scrolling lists.
