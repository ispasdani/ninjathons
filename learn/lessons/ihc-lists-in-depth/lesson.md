You've met `<ul>` and `<ol>` already. Lists are worth a second look because so much of the web is secretly a list: navigation menus, search results, comment threads, steps in a checkout. Marking them up as lists tells screen readers "this is a list of 6 items", which people use to decide whether to listen or skip.

## Three kinds

- **`<ul>`**: order doesn't matter (ingredients, features, links in a menu).
- **`<ol>`**: order matters (steps, rankings).
- **`<dl>`**: a **description list** of name–value pairs: a glossary, the specs of a product, the facts at the top of a recipe.

```html
<dl>
  <dt>Weight</dt>
  <dd>1.2 kg</dd>
  <dt>Colours</dt>
  <dd>Red</dd>
  <dd>Black</dd>
</dl>
```

A `<dt>` is the term, and the `<dd>`s after it describe it. One term can have several descriptions, as Colours does here.

## Numbering ordered lists

`<ol>` has attributes that change how it counts, without you typing any numbers:

| Attribute | Effect |
|---|---|
| `start="5"` | the first item is numbered 5 |
| `reversed` | counts down (great for a top-ten) |
| `type="a"` / `"A"` / `"i"` / `"I"` | letters or Roman numerals |

On a single `<li>`, `value="10"` jumps the count to 10 from that item on.

## Nesting

A sub-list belongs **inside** the `<li>` it expands on, never directly inside the `<ul>`:

```html
<ul>
  <li>Fruit
    <ul>
      <li>Apples</li>
      <li>Pears</li>
    </ul>
  </li>
  <li>Bread</li>
</ul>
```

Only `<li>` elements may be children of `<ul>` and `<ol>`. Putting the inner list directly in the outer one is invalid, and assistive technology can't tell which item it belongs to.

## Lists without bullets

A navigation bar is a list of links, but you don't want bullets. Keep the list and remove the bullets with CSS (`list-style: none; padding: 0`). One catch: Safari stops announcing a list as a list when its bullets are removed. If that matters, add `role="list"` to the `<ul>`.
