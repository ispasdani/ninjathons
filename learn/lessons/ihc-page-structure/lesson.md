To a browser, `<div>` and `<main>` look the same: both are blocks with no styling. The difference is **meaning**. Elements like `<main>`, `<nav>` and `<footer>` are **landmarks**: screen readers list them so people can jump straight to "main content" or "navigation" instead of listening to the whole page from the top. Search engines and browser reading modes use them too.

## The landmark elements

| Element | Use it for |
|---|---|
| `<header>` | introductory content: the site's logo and title, or the top of an article |
| `<nav>` | a major block of navigation links |
| `<main>` | the page's main content. **Exactly one** per page |
| `<article>` | something that stands on its own: a blog post, a product card, a comment |
| `<section>` | a themed part of the page, usually with its own heading |
| `<aside>` | related but secondary content: a sidebar, a "see also" box |
| `<footer>` | closing content: copyright, contact links, an article's author |

A typical page:

```html
<header>
  <a href="/">Acme</a>
  <nav>…</nav>
</header>
<main>
  <article>
    <h1>Release notes</h1>
    <section>…</section>
  </article>
  <aside>…</aside>
</main>
<footer>…</footer>
```

## Choosing between them

- **Would it make sense on its own**, say in an RSS reader? Then it's an `<article>`.
- **Is it a chapter of something bigger** with a heading? A `<section>`.
- **Is it just a box for styling**, with no meaning of its own? Then `<div>` is the honest choice. Don't use `<section>` as a fancy `div`.

`<header>` and `<footer>` can appear more than once: the page has one, and so can each article.

## A few small but meaningful elements

- `<time datetime="2026-03-14">14 March</time>`: a date people read, plus one machines can.
- `<address>`: contact details for the nearest article or the page.
- `<figure>` and `<figcaption>`: an image, chart or code sample with its caption.
- `<strong>` (important) and `<em>` (stressed) are about meaning; `<b>` and `<i>` only change the look.

## Headings make the outline

Landmarks are one way people navigate; headings are the other. Use one `<h1>` for the page's main title and then go down one level at a time (`h2`, then `h3`) without skipping. Pick the heading level for the structure and set the size with CSS.
