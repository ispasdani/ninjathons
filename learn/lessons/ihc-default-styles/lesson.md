Write an `<h1>` with no CSS at all and it's still big, bold and has a margin. Those looks come from the browser's **user-agent stylesheet**: a built-in set of rules every browser applies before yours. That's why a plain HTML page is readable, but it also means your page starts from someone else's choices, and those choices differ a little between Chrome, Firefox and Safari.

You can see them: open DevTools, select an element, and look at the Styles panel. Rules labelled **user agent stylesheet** are the browser's.

## What a reset does

A **CSS reset** is a short block of rules at the top of your stylesheet that removes the defaults you don't want, so every browser starts from the same place. Some teams use a published one (like Josh Comeau's *modern CSS reset* or *modern-normalize*); many write their own. Either way, you should understand every line.

```css
*, *::before, *::after {
  box-sizing: border-box;
}
body, h1, h2, h3, p, ul, ol, figure {
  margin: 0;
}
ul[role="list"], ol[role="list"] {
  list-style: none;
  padding: 0;
}
img, svg, video {
  display: block;
  max-width: 100%;
}
input, button, textarea, select {
  font: inherit;
}
```

Line by line:

1. **`box-sizing: border-box`** makes `width` include padding and border, so a 300px box with 20px padding stays 300px. Nearly everyone wants this.
2. **No margins** on text elements; you add spacing deliberately later.
3. **Lists** lose bullets and indent when you're using them for things like menus (here only lists marked `role="list"`, so ordinary lists in articles keep their bullets).
4. **Media** become blocks (no mystery gap under images, which are inline by default and sit on the text baseline) and can't overflow their container.
5. **Form controls** use the page's font instead of the browser's tiny system font.

## Reset or normalise?

A *reset* removes styles; a *normaliser* (like `normalize.css`) keeps useful defaults and only fixes the differences between browsers. Modern browsers agree on much more than they used to, so a small reset like the one above is usually enough.

## Add your own spacing back

After a reset, nothing has a margin. A neat way to space a column of things is the "stack" selector, which adds space only *between* children:

```css
.stack > * + * {
  margin-top: 1rem;
}
```

`* + *` means "an element that has a sibling right before it", so the first child gets no top margin.
