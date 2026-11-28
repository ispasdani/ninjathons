A **media query** applies CSS only when a condition about the device or browser is true, most often the viewport's width:

```css
@media (min-width: 700px) {
  .layout { grid-template-columns: 1fr 240px; }
}
```

## Mobile first

Write the base styles for small screens, with no media query, then **add** to them as space grows with `min-width` queries:

```css
.layout { display: grid; gap: 16px; }                  /* phones: one column */

@media (min-width: 700px) {
  .layout { grid-template-columns: 1fr 240px; }         /* tablets: add a sidebar */
}

@media (min-width: 1100px) {
  .layout { grid-template-columns: 200px 1fr 240px; }   /* desktops: add a third column */
}
```

Why mobile first?

- Small-screen styles are usually **simpler**: one column, stacked content. Starting simple and adding is easier than starting complex and undoing.
- Each query only contains what **changes**, so the CSS stays short.
- It forces you to decide what really matters on the smallest screen.

The opposite approach (`max-width` queries overriding desktop styles) works too, but tends to pile up overrides.

## Choosing breakpoints

Don't pick breakpoints from a list of devices; there are thousands and they change every year. Instead, widen your browser slowly and add a breakpoint **where the content starts to look wrong**: lines get too long, there's room for a sidebar, the nav no longer fits. Two or three breakpoints are usually plenty.

Newer syntax lets you write ranges more readably: `@media (700px <= width < 1100px)`.

## Not just width

Media queries can test much more:

| Query | Matches |
|---|---|
| `(prefers-color-scheme: dark)` | the user chose dark mode |
| `(prefers-reduced-motion: reduce)` | the user wants less motion |
| `(hover: hover)` / `(pointer: coarse)` | a mouse that can hover / a touch screen |
| `(orientation: landscape)` | wider than tall |
| `print` | printing (hide navigation, show link URLs) |

`(hover: hover)` is better than guessing from width whether people can hover: a large tablet can't, a small laptop can.

## Placing content differently

Grid placement lets a breakpoint move things without changing the HTML: a table of contents that comes after the article in the source (good for small screens and reading order) can move into a left column on large screens with `grid-column: 1; grid-row: 1`. Keep the HTML order sensible for keyboard and screen reader users, since they follow the source, not the visual layout.

## A responsive navigation

A common pattern: on small screens, hide the links behind a menu button; from a breakpoint up, show them in a row and hide the button. The button needs `aria-expanded` and a little JavaScript to toggle the menu (from the ARIA lesson).
