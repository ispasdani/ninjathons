Line numbers are precise but hard to read later. Grid also lets you **name** parts of the layout, and the most readable way is to draw it.

## Template areas

```css
.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header"
    "sidebar content"
    "footer  footer";
  min-height: 100vh;
}
.page > header { grid-area: header; }
.page > nav    { grid-area: sidebar; }
.page > main   { grid-area: content; }
.page > footer { grid-area: footer; }
```

- Each quoted string is a **row**; each word in it is a **column**.
- Repeating a name makes that area span those cells. Areas must be **rectangles**: an L shape is invalid and the whole declaration is ignored.
- A `.` is an empty cell.
- `grid-area` on an item names the area it goes in.

## Rearranging is now trivial

On a narrow screen, stack everything by redrawing the template. The items' CSS doesn't change:

```css
@media (max-width: 700px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas:
      "header"
      "content"
      "sidebar"
      "footer";
  }
}
```

## Named lines

You can name lines instead of areas, in square brackets inside the track list:

```css
.article {
  display: grid;
  grid-template-columns:
    [full-start] 1fr
    [content-start] min(65ch, 100%) [content-end]
    1fr [full-end];
}
.article > *      { grid-column: content; }
.article > .bleed { grid-column: full; }
```

Naming lines `content-start` and `content-end` creates an area called `content` automatically. This is a popular pattern for articles: text stays in a readable column while images and quotes can break out to the full width.

## The `grid-template` shorthand

`grid-template` sets rows, columns and areas in one go. It's compact but harder to read, so many people keep the three properties separate.
