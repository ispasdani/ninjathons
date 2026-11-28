Both flexbox and grid can do a lot of the same things, so how do you choose? It's less "which is better" and more "which describes this layout most naturally". Most real interfaces use both.

## One dimension or two?

- **Flexbox** works along one axis. Items line up in a row (or column) and wrap if allowed, but each wrapped row is laid out on its own: items in different rows don't line up with each other.
- **Grid** works in two. Items line up in rows *and* columns, because the tracks are shared.

If you've ever had a wrapping flex layout where the last row's items stretched to a different width from the rows above, that's flexbox being one-dimensional. Grid wouldn't do that.

## Content-out or layout-in?

- **Flexbox is content-out**: the items' sizes drive the layout. Great when you don't know how many items there are or how big they'll be: tags, buttons in a toolbar, a nav bar.
- **Grid is layout-in**: you define the structure and put content into it. Great for page layouts, card grids, forms with aligned columns.

## Typical choices

| Pattern | Usually |
|---|---|
| page shell (header, sidebar, main, footer) | grid |
| card grid | grid |
| nav bar, toolbar, button group | flexbox |
| inside a card (title, text, footer pinned to the bottom) | flexbox column |
| tags or chips that wrap | flexbox with `flex-wrap` |
| a form with aligned labels and fields | grid |
| centring one thing | either: `display: grid; place-items: center` is shortest |

## Nesting them

A grid item can be a flex container and vice versa. A common combination:

```css
.board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.task  { display: flex; flex-direction: column; gap: 8px; }
.task .meta { margin-top: auto; } /* pinned to the bottom of each card */
```

Grid makes all the cards in a row the same height (items stretch to the row by default); flexbox inside each card pushes the footer down so footers line up across the row. Neither tool does both jobs alone.

## Subgrid

`grid-template-columns: subgrid` lets a nested grid use its parent's tracks, so things inside separate cards (titles, prices, buttons) can line up with each other. It's supported in all current browsers and is worth reaching for when card contents must align across a row.
