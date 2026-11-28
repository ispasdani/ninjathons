People visit your site on phones, tablets, laptops, huge monitors and everything in between, held upright or sideways, zoomed in or not. **Responsive design** means one page that adapts to all of them, rather than separate mobile and desktop sites.

## The viewport meta tag

Without this line in the `<head>`, phones pretend to be about 980px wide and shrink the whole page down to fit, so text is tiny:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Every responsive page needs it. Never add `user-scalable=no` or `maximum-scale=1`: blocking zoom fails people who need to enlarge text.

## Fluid, not fixed

The single biggest cause of broken mobile layouts is **fixed widths**. A `width: 680px` box overflows a 375px phone and forces sideways scrolling. Instead:

```css
.article {
  width: 90%;          /* fill most of the screen */
  max-width: 680px;    /* but stop growing at a readable width */
  margin: 0 auto;
}
```

Or in one declaration: `width: min(90%, 680px)`. Percentages, `max-width`, flexbox and grid adapt; fixed pixel widths don't.

## Flexible media

```css
img, video, svg {
  max-width: 100%;
  height: auto;
}
```

Images can't overflow their container, and keep their proportions as they shrink. Long code blocks and wide tables need their own sideways scroll (`overflow-x: auto`) so they don't stretch the whole page.

## Relative units

`rem` for text and spacing respects people's font-size settings; `ch` keeps line lengths readable; `%` and `vw` follow the available space.

## Test at many sizes

- DevTools' **device toolbar** (Ctrl/Cmd+Shift+M) lets you drag the width continuously. Drag slowly from 320px to 1600px and watch for the moment something breaks: that's where a fix is needed, whatever device it corresponds to.
- Test on a real phone too: touch, the on-screen keyboard and the moving address bar behave differently from an emulator.
- Zoom to 400% on a desktop: it should behave like a narrow phone.

## The plan for this module

1. **Natural responsiveness**: layouts that adapt with no breakpoints at all.
2. **Responsive images**: serving the right file to each screen.
3. **Media queries**: changing the layout at breakpoints, mobile first.
4. **Container queries**: components that adapt to the space they're given.

A good rule: get as far as you can with fluid layouts, and add media queries only where the design actually needs to change.
