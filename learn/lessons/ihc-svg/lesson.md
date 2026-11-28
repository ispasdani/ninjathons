A PNG or JPEG is a grid of pixels; scale it up and it goes blurry. **SVG** (Scalable Vector Graphics) describes a picture as shapes instead: "a circle here, a line there". The browser redraws the shapes at any size, so icons and logos stay sharp on every screen, and the file is often tiny.

SVG is written in markup that looks a lot like HTML, and you can put it straight into a page.

## The canvas: `viewBox`

```html
<svg width="48" height="48" viewBox="0 0 24 24">
  <rect x="2" y="2" width="20" height="20" rx="4" fill="#facc15" />
</svg>
```

- `viewBox="0 0 24 24"` sets up the drawing's own coordinate system: it starts at `0, 0` (top left) and is 24 units wide and 24 tall.
- `width` and `height` say how big to draw it on the page. Here every unit becomes 2 pixels.

Change `width` and `height` and the whole drawing scales, because every shape uses the `viewBox`'s units. This is why icon sets are drawn on a small grid like 24 by 24.

## Basic shapes

| Element | Key attributes |
|---|---|
| `<rect>` | `x`, `y`, `width`, `height`, `rx` (rounded corners) |
| `<circle>` | `cx`, `cy` (centre), `r` |
| `<line>` | `x1`, `y1`, `x2`, `y2` |
| `<polyline>` | `points="x1 y1 x2 y2 …"`, an open run of straight lines |
| `<polygon>` | like `polyline`, but closed |
| `<path>` | `d="…"`, any shape at all (below) |
| `<text>` | `x`, `y` and its text content |

Every shape takes `fill` (the inside) and `stroke` (the outline), plus `stroke-width`. `fill="none"` draws just the outline; `fill="currentColor"` uses the surrounding CSS `color`, which is how icon buttons change colour on hover.

## Paths

`<path>`'s `d` attribute is a little drawing language: `M` moves the pen, `L` draws a line, `C` and `Q` draw curves, `Z` closes the shape. You'll rarely write complex paths by hand; design tools and icon libraries export them. It's still worth recognising `M 4 12 L 10 18 L 20 6` as "move, then two straight lines", a tick.

## Inline, `<img>` or CSS?

- **Inline `<svg>`** can be styled with CSS (`fill`, `stroke`, `currentColor`) and animated. Best for icons that react to the page.
- **`<img src="logo.svg" alt="…">`** is simpler, gets cached, and keeps your HTML short, but CSS can't reach inside it.
- **`background-image: url(pattern.svg)`** is for purely decorative art.

## Accessible SVG

A screen reader can't describe a drawing on its own. For a meaningful inline SVG, add `role="img"` and an `aria-label` (or a `<title>` as its first child). For a purely decorative one, hide it with `aria-hidden="true"` so it isn't announced at all.
