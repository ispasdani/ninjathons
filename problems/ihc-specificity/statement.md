When two rules set the same property on an element, the one with the higher **specificity** wins. Return the specificity of a single CSS selector as three numbers `[ids, classes, types]`:

- **ids**: each `#id`.
- **classes**: each `.class`, attribute selector `[…]` and pseudo-class `:hover`, `:first-child`, `:nth-child(2n)` and so on.
- **types**: each element name (`div`, `a`) and pseudo-element `::before`, `::after`.

Some things count differently:

- `*` and combinators (space, `>`, `+`, `~`) count nothing.
- `:not(…)` and `:is(…)` count as their **most specific** argument (compare ids first, then classes, then types); the pseudo-class itself counts nothing.
- `:where(…)` counts nothing at all, arguments included.

## Constraints

- `1 <= selector.length <= 200`
- Names contain letters, digits, `-` and `_`. Attribute selectors contain no `]` inside them. Pseudo-elements always use two colons.
