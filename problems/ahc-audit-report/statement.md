Write a small automated accessibility checker, like the ones built into browser devtools. A page is given as a flat list of elements in document order, one per line (numbered from 1), formatted `TAG|ATTRS|TEXT`:

- `ATTRS` is `name=value` pairs separated by `;` (a name with no `=` is an attribute with an empty value). It may be empty.
- `TEXT` is the element's text (may be empty or missing).

Report every problem as `LINE RULE`, by line, and within a line in this order:

| Rule | Problem |
|---|---|
| `img-alt` | an `img` with no `alt` attribute at all (`alt` with an empty value is fine) |
| `name` | a `button` or `a` whose accessible name is empty: its `aria-label` if present and not blank, otherwise its text (ignoring surrounding spaces) |
| `label` | an `input`, `select` or `textarea` (except inputs whose `type` is `hidden`, `submit` or `button`) that has no non-blank `aria-label` and no `label` anywhere on the page whose `for` equals its `id` |
| `heading-order` | a heading `h1`–`h6` more than one level deeper than the previous heading (the first heading may only be `h1`) |
| `duplicate-id` | an element whose `id` is also used by another element |
| `tabindex` | a `tabindex` greater than 0 |

## Constraints

- Up to 2000 lines; tags are lowercase; values contain no `;` or `|`.
