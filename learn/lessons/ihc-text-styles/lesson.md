Most of a website is text, so text styling is where a page earns most of its polish.

## Fonts

```css
body {
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
}
```

`font-family` is a list: the browser uses the first font it has, so always end with a generic family (`sans-serif`, `serif`, `monospace`). `system-ui` uses the operating system's own interface font, which looks native and costs nothing to load.

To use a font the visitor doesn't have, load it as a **web font**, either from a service such as Google Fonts (a `<link>` in your `<head>`) or from your own files with `@font-face`:

```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}
```

`font-display: swap` shows the fallback font straight away and swaps in the web font once it arrives, so text is never invisible while loading. Every extra font file is a download, so use as few weights as you can.

## The text properties you'll use most

| Property | Example | Does |
|---|---|---|
| `font-size` | `1.125rem` | size |
| `font-weight` | `400`, `700` | thickness (100 to 900; `bold` is 700) |
| `font-style` | `italic` | slant |
| `line-height` | `1.5` | space between lines. Use a number with no unit, so it scales with the font size |
| `letter-spacing` | `0.05em` | space between letters; small caps and uppercase labels need a little extra |
| `text-transform` | `uppercase` | changes how text is drawn, not the text itself (screen readers still read the original) |
| `text-align` | `center` | alignment within the line box |
| `text-decoration` | `underline`, `none` | lines under, over or through |
| `text-shadow` | `0 1px 2px rgb(0 0 0 / .3)` | shadow: x, y, blur, colour |

Keep body text around 16px or larger with a line height between 1.4 and 1.7. Headings usually want a tighter line height (1.1 to 1.3).

## Truncating with an ellipsis

Long titles in a narrow card can be cut off with "…". It needs three properties together, plus a width:

```css
.title {
  white-space: nowrap;     /* keep it on one line */
  overflow: hidden;        /* hide what doesn't fit */
  text-overflow: ellipsis; /* and show … where it's cut */
}
```

For multiple lines, `-webkit-line-clamp: 3` (with `display: -webkit-box` and `-webkit-box-orient: vertical`) clamps to three lines. Despite the prefix, every modern browser supports it.

## Don't use text for layout

If you're adding spaces or `<br>`s to move text around, use margins, padding or alignment instead. Text should only contain what it says.
