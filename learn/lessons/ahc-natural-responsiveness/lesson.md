The best responsive layouts often need no media queries at all. Flexbox, grid and CSS functions can adapt **continuously** to the space available, which handles every screen size, not just the ones you thought of.

## Wrapping flexbox

```css
.features {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.feature {
  flex: 1 1 240px; /* grow, shrink, start from 240px */
}
```

Each card wants to be 240px. When three fit in a row, they share it; when they don't, one wraps to the next line and stretches to fill it. On a phone they stack. No breakpoints, and it works at every width in between.

## Auto-fitting grids

From the grid module:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
  gap: 16px;
}
```

As many columns as fit, each at least 220px, never overflowing a very narrow screen. Grid keeps the columns aligned across rows, which wrapping flexbox doesn't.

## The sidebar that steps aside

```css
.with-sidebar {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}
.with-sidebar > .sidebar { flex: 1 1 240px; }
.with-sidebar > .content { flex: 999 1 400px; }
```

The content's huge `flex-grow` means it takes almost all the spare space; when there isn't room for both at their minimums, the sidebar wraps underneath. A full layout switch, with no breakpoint.

## Fluid type and spacing

`clamp()` scales smoothly between a minimum and a maximum:

```css
h1 { font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem); }
.section { padding-block: clamp(32px, 6vw, 96px); }
```

Big headings on big screens, sensible ones on phones, and everything in between.

## Intrinsic sizing

Let content decide where it can: `width: fit-content` for buttons and badges, `max-width: 65ch` for text, `aspect-ratio` for media. The less you hard-code, the less breaks.

## When you do need a breakpoint

Natural techniques can't **reorder** content, hide a menu behind a button, or make a design decision like "on large screens the image goes beside the text". That's what media queries are for, and they're next. But starting from a naturally responsive base means you'll need far fewer of them.
