You've already met the idea that when two rules disagree, one of them wins. This lesson makes the rules precise, because almost every "why isn't my CSS working?" is a cascade question.

## The order of the tie-breakers

For each property on each element, the browser collects every declaration that applies and picks a winner by checking, in this order:

1. **Origin and importance.** Your styles beat the browser's defaults. A declaration marked `!important` beats normal ones.
2. **Cascade layers** (`@layer`), if you use them: later layers beat earlier ones.
3. **Specificity**: how precise the selector is.
4. **Order**: if everything else ties, the rule that comes **last** wins.

## Specificity as three numbers

Write specificity as **(ids, classes, types)** and compare left to right, like version numbers:

| Selector | Specificity |
|---|---|
| `p` | (0, 0, 1) |
| `.intro` | (0, 1, 0) |
| `p.intro` | (0, 1, 1) |
| `nav a:hover` | (0, 1, 2) |
| `#main .card` | (1, 1, 0) |

- **ids**: `#something`
- **classes**: `.class`, attribute selectors `[type="email"]` and pseudo-classes `:hover`, `:nth-child(2)`
- **types**: element names `div` and pseudo-elements `::before`

One id beats any number of classes: (1, 0, 0) beats (0, 12, 0). The universal selector `*` and combinators (` `, `>`, `+`, `~`) add nothing.

Three pseudo-classes are special:

- `:is(a, .b)` and `:not(a, .b)` count as their **most specific** argument.
- `:where(…)` always counts as **zero**, which makes it perfect for defaults that are easy to override.

Inline styles (`style="…"`) beat any selector, and `!important` beats inline styles.

## Inheritance

Some properties are **inherited**: if you don't set them on an element, it takes its parent's value. Mostly text properties: `color`, `font-*`, `line-height`, `text-align`. Box properties like `margin`, `border` and `background` are not inherited. An inherited value always loses to any rule that targets the element directly, however weak its selector.

You can control it with the keywords `inherit` (take the parent's value), `initial` (the property's default) and `unset`.

## Keeping it under control

- **Prefer classes.** Styling with single classes keeps everything at (0, 1, 0), so order decides and nothing surprises you.
- **Avoid ids in CSS.** They're hard to override without another id.
- **Treat `!important` as a last resort**, for utilities like `.hidden` that must always win.
- **In DevTools**, the Styles panel lists every rule for an element, with losing declarations crossed out. That's the fastest way to see why a rule lost.

In the exercise you'll write the specificity calculation yourself, which is the best way to make it stick.
