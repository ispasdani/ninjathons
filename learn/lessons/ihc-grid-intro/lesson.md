Flexbox lays things out in **one** direction: a row or a column. CSS Grid lays them out in **two** at once: rows *and* columns, so items line up both across and down. Page layouts, card grids, galleries and dashboards are all naturally grids.

## A first grid

```css
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}
```

That's it: every child of `.grid` becomes a **grid item**, and they fill the three columns in order, starting a new row every three items.

- `display: grid` makes the element a **grid container**. Only its direct children become items, the same rule as flexbox.
- `grid-template-columns` lists the columns (also called **tracks**). `1fr` is "one fraction of the free space", so three `1fr`s are three equal columns.
- `gap` sets the space between rows and columns (`row-gap` and `column-gap` set them separately). Gaps only go *between* tracks, never around the outside.

## Rows

You didn't define any rows, so the browser created them as needed. These automatic rows are as tall as their tallest item. To give them a size:

```css
.grid { grid-auto-rows: 120px; }
.grid { grid-auto-rows: minmax(120px, auto); } /* at least 120px, taller if the content needs it */
```

## The parts of a grid

- **Lines** are the dividers between tracks, numbered from 1. Three columns have **four** column lines.
- **Tracks** are the rows and columns.
- **Cells** are the single spaces where a row and a column cross.
- **Areas** are rectangles of one or more cells.

## See it in DevTools

Every browser's DevTools has a grid overlay: in Chrome or Firefox, click the small `grid` badge next to the element in the Elements panel. It draws the lines, their numbers and the gaps on the page, which makes grid far easier to learn. Turn it on for every exercise in this module.

## Grid or flexbox?

Short answer: **flexbox when the content decides the layout**, **grid when the layout decides where the content goes**. A row of tags that should wrap however it fits is flexbox; cards that must line up in neat columns are grid. You'll compare them properly at the end of the module, and in practice you'll use both, often one inside the other.
