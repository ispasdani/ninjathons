By default, grid places items one after another into the next free cell. You can also put an item exactly where you want it, and make it cover more than one cell.

## By line number

```css
.hero {
  grid-column: 1 / 3;  /* from column line 1 to column line 3: two columns */
  grid-row: 1 / 2;     /* the first row */
}
```

`grid-column` is shorthand for `grid-column-start` and `grid-column-end`. Remember that lines sit *between* tracks: in a four-column grid the lines are 1 to 5.

**Negative numbers count from the end.** `-1` is the last line of the explicit grid, so `grid-column: 1 / -1` always spans the full width, however many columns there are. It's one of the most useful lines in all of grid.

## Spanning

Often you know how big an item is but not exactly where it goes:

```css
.wide { grid-column: span 2; }       /* two columns wide, wherever it lands */
.feature { grid-column: 3 / span 2; } /* starts at line 3, two columns wide */
```

## Overlapping

Two items can be placed in the same cells, and they'll overlap. Later items are drawn on top, or use `z-index`. This makes text over an image easy, without absolute positioning:

```css
.card > * { grid-area: 1 / 1; } /* every child in the same single cell */
```

## Auto-placement and holes

Items you don't place flow into the free cells in order, row by row. When a big item doesn't fit at the end of a row, it moves to the next row and **leaves a hole**. `grid-auto-flow: dense` tells the browser to go back and fill holes with later, smaller items:

```css
.gallery { grid-auto-flow: dense; }
```

Dense packing changes the visual order, which can confuse keyboard users whose focus jumps around the page. Fine for a photo gallery, not for a form.

## Visual order and source order

Grid makes it easy to show items in a different order from the HTML. Screen readers and the Tab key still follow the **HTML** order, so keep the source in a sensible reading order and only rearrange things visually when the order doesn't carry meaning.
