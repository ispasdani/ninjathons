Media queries ask about the **screen**. But a component doesn't care how big the screen is; it cares how much space **it** has. The same product card might sit in a wide main column and in a narrow sidebar on the same page, at the same screen width. **Container queries** let it adapt to each.

## Making a container

```css
.card-slot {
  container-type: inline-size;
}
```

This marks the element as a **query container**. `inline-size` means its width can be queried (and it must not depend on its children's width).

## Querying it

```css
.card {
  display: grid;
  gap: 12px;            /* narrow: image above text */
}

@container (min-width: 420px) {
  .card {
    grid-template-columns: 160px 1fr;   /* wide: image beside text */
  }
  .card h3 {
    font-size: 22px;
  }
}
```

The rules inside `@container` apply when the **nearest container ancestor** is at least 420px wide. The card in the main column goes side by side; the one in the sidebar stays stacked. Same CSS, same screen, different layouts.

## Named containers

With nested containers, name them and query a specific one:

```css
.sidebar { container: sidebar / inline-size; }

@container sidebar (min-width: 300px) {
  .widget { … }
}
```

## Container units

Inside a container, `cqi` is 1% of the container's inline size (like `vw`, but for the container):

```css
.card h3 { font-size: clamp(1rem, 4cqi, 1.75rem); }
```

Text scales with the card, not with the window.

## Things to know

- An element can't query **itself**: the query looks at an ancestor. That's why the card sits inside a `.card-slot` wrapper.
- `container-type: inline-size` applies size containment, so the container's width mustn't depend on its content. Grid cells and normal blocks are fine.
- Container queries are supported in all current browsers.

## Media or container?

- **Media queries** for page-level layout: how many columns the page has, whether the nav collapses.
- **Container queries** for components: cards, widgets, anything that might be placed in spaces of different sizes.

Together they let you build truly reusable components: drop the card anywhere and it looks right.
