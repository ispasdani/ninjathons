Projects pull a course's ideas together. This first one is small but detailed: a menu card for a café called **Ember & Oat**, in the style of a printed menu.

You'll write both the HTML and the CSS. The exercise gives every measurement; this page is about approach.

## What it exercises

- **Semantic structure**: an `<article>` with a `<header>`, one `<section>` per part of the menu, and a `<footer>`.
- **Tables for tabular data**: each menu row pairs an item with its price, which makes it a table. Row headers (`<th scope="row">`) hold the item names, so a screen reader announces "Flat white, 3.20".
- **Typography**: a serif font, uppercase labels with letter spacing, a big centred title.
- **Default styles**: table headers are bold and centred by default; the design wants them plain and left-aligned.

## Suggested steps

1. Write the HTML with no styles and read it top to bottom.
2. Set the page background and the card: width, centring, padding, border.
3. Style the header: the title, then the tagline.
4. Style the section headings: uppercase, spaced out, with an underline made from a bottom border.
5. Style the tables: full width, collapsed borders, prices on the right.

## Typography tips you can reuse

- Uppercase text looks cramped, so give it extra `letter-spacing` (0.1em to 0.2em).
- `font-variant-numeric: tabular-nums` makes every digit the same width, so prices line up in a column. It isn't checked here, but try it.
- An `&amp;` in HTML is how you write a literal `&`. Browsers usually forgive a bare `&`, but escaping it is correct.

## Stretch goals (not checked)

- Add dotted "leader" lines between each item and its price (hint: a flex row with a dotted bottom border on a growing middle element).
- Add a `@media print` block that removes the background colour so the menu prints cleanly.
