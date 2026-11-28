One line of grid can replace a stack of media queries:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
```

Read it as: "make as many columns as fit, each at least 220px, and share any leftover space between them." On a phone that's one column, on a tablet two or three, on a wide screen four or five, and the cards always fill the row neatly.

## auto-fill vs auto-fit

Both create as many tracks as fit. The difference shows when there are **fewer items than columns**:

- **`auto-fill`** keeps the empty columns. Two cards in a wide container stay 220px-ish and the rest of the row is empty space.
- **`auto-fit`** collapses empty columns to zero, so the `1fr`s stretch and the two cards share the whole width.

Use `auto-fill` when items should keep a consistent size (a product grid); `auto-fit` when a few items should fill the row.

## The overflow trap

`minmax(220px, 1fr)` overflows on screens narrower than 220px plus the padding. The robust version caps the minimum at the container's width:

```css
grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
```

## Alignment

Grid uses the same alignment words as flexbox, in two directions:

| Property | Aligns | Along |
|---|---|---|
| `justify-items` | items inside their cells | the row (horizontal) |
| `align-items` | items inside their cells | the column (vertical) |
| `justify-content` | the whole grid inside the container | horizontal |
| `align-content` | the whole grid inside the container | vertical |
| `justify-self` / `align-self` | one item | either |

Items stretch to fill their cell by default. `place-items: center` sets both directions at once, and on a container with a single child it's the shortest way to centre something in CSS:

```css
.center { display: grid; place-items: center; }
```

## Images in grid cells

Images keep their own proportions and can overflow or leave gaps. `width: 100%`, a fixed `height` (or `aspect-ratio: 4 / 3`) and `object-fit: cover` make every image fill its cell and crop neatly.
