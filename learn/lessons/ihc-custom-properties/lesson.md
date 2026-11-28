When the same colour appears in forty places, changing it means forty edits and one you'll miss. **Custom properties** (often called CSS variables) let you name a value once and use it everywhere.

## Define and use

```css
:root {
  --brand: #7c3aed;
  --space: 16px;
  --radius: 8px;
}
.button {
  background: var(--brand);
  padding: calc(var(--space) / 2) var(--space);
  border-radius: var(--radius);
}
```

- A custom property's name starts with two dashes and is **case-sensitive**.
- `:root` is the `<html>` element, the usual home for site-wide values.
- `var(--name)` reads it.

## They inherit and cascade

Custom properties are ordinary properties that happen to be inherited. Redefine one on an element and everything inside that element sees the new value:

```css
.theme-dark {
  --bg: #0f172a;
  --text: #e2e8f0;
}
```

Put `class="theme-dark"` on `<body>` (or on a single card) and every rule using `var(--bg)` inside it switches. This is how most sites do dark mode:

```css
@media (prefers-color-scheme: dark) {
  :root { --bg: #0f172a; --text: #e2e8f0; }
}
```

## Fallbacks

`var(--name, fallback)` uses the fallback when `--name` isn't defined anywhere up the tree:

```css
.badge { background: var(--badge-bg, #e5e7eb); }
```

This is handy for components: they work out of the box, and a page can still customise them by setting `--badge-bg`.

## Things to know

- A variable holds **any** text, which is checked only where it's used. `--gap: 1rem 2rem` is fine; using it in `width` makes that declaration invalid at that point.
- If the value is invalid where it's used, the property falls back to its inherited or initial value, not to an earlier declaration. That catches people out.
- JavaScript can read and set them: `el.style.setProperty("--brand", "teal")`, which makes them the bridge between scripts and styles.

## Sass variables vs custom properties

Preprocessor variables (`$brand`) are replaced with plain values when the CSS is built; the browser never sees them. Custom properties live in the browser, so they can change at runtime, per element, and in media queries. Today, custom properties are the default choice.
