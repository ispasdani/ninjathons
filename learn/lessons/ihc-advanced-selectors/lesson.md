Classes are the workhorse of CSS, but sometimes you can't add one (the HTML comes from a CMS or a Markdown file) or you want a rule that follows the structure automatically. That's what combinators and attribute selectors are for.

## Combinators

| Selector | Matches |
|---|---|
| `article p` | any `p` **inside** an `article`, at any depth (descendant) |
| `article > p` | a `p` that is a **direct child** of an `article` |
| `h2 + p` | the `p` **immediately after** an `h2`, sharing the same parent |
| `h2 ~ p` | **every** `p` after an `h2`, sharing the same parent |

```css
.menu > li { display: inline-block; } /* top-level items only, not sub-menus */
h2 + p { margin-top: 0; }             /* the intro paragraph under each heading */
input:checked ~ .details { display: block; } /* a classic no-JavaScript toggle */
```

The sibling combinators only look **forward**: there's no "previous sibling" combinator. (`:has()`, below, gets around that.)

## Attribute selectors

| Selector | Matches when the attribute… |
|---|---|
| `[disabled]` | exists at all |
| `[type="email"]` | equals exactly |
| `[href^="https"]` | **starts** with |
| `[href$=".pdf"]` | **ends** with |
| `[class*="icon"]` | **contains** anywhere |
| `[lang|="en"]` | is `en` or starts with `en-` |

Add `i` before the closing bracket to ignore case: `[href$=".PDF" i]`. Real-world uses: marking external links, styling inputs by type, adding a file icon to download links.

## `:has()`: the parent selector

For years CSS had no way to style an element based on what it **contains**. `:has()` changed that:

```css
.card:has(img) { padding-top: 0; }           /* cards that contain an image */
label:has(+ input:invalid) { color: crimson; } /* a label whose next input is invalid */
```

It's supported in every current browser. Use it for genuinely structural cases; a class is still clearer when you control the HTML.

## Specificity reminder

Combinators add nothing; attribute selectors count like classes. `nav > ul > li > a` is (0, 0, 4), still weaker than one class. Long chains are also fragile: they break as soon as the HTML structure changes. Aim for the **shortest selector that's still precise**.
