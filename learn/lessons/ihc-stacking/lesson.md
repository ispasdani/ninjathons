When boxes overlap, something decides which is drawn on top. Usually it's simple: later in the HTML is on top. `z-index` lets you change that, and a concept called the **stacking context** explains every time it seems not to work.

## The default order

Within a stacking context the browser paints, from bottom to top:

1. the context's own background and borders,
2. positioned elements with a **negative** `z-index`,
3. normal, non-positioned blocks,
4. floats,
5. inline content,
6. positioned elements with `z-index: auto` or `0`, in HTML order,
7. positioned elements with a **positive** `z-index`, lowest first.

## z-index

`z-index` takes a whole number and **only works on positioned elements** (and on flex and grid children). Higher numbers are drawn above lower ones.

```css
.toolbar  { position: sticky; top: 0; z-index: 10; }
.dropdown { position: absolute; z-index: 20; }
.backdrop { position: fixed; inset: 0; z-index: 100; }
```

## Stacking contexts

Here's the part that trips everyone up. Some properties create a new **stacking context**: a self-contained layer whose children are stacked *inside* it and then placed, as a group, among its siblings. A child's `z-index` can't escape its context.

```html
<div class="header" style="position: relative; z-index: 1">
  <div class="menu" style="position: absolute; z-index: 9999">…</div>
</div>
<main style="position: relative; z-index: 2">…</main>
```

The menu is drawn **below** `main`, despite 9999, because the whole header context (z-index 1) is below main's (z-index 2). Raise the *header's* `z-index`, not the menu's.

Things that create a stacking context include:

- a positioned element with a `z-index` other than `auto`,
- `position: fixed` or `sticky`,
- `opacity` below 1,
- `transform`, `filter`, `perspective`,
- `isolation: isolate` (which exists for exactly this purpose).

## Keeping it sane

Pick a small scale and stick to it, ideally as custom properties:

```css
:root {
  --z-dropdown: 10;
  --z-sticky: 20;
  --z-modal: 100;
  --z-toast: 200;
}
```

When something won't come to the front, open DevTools and walk **up** from the element, looking for an ancestor that creates a stacking context.
