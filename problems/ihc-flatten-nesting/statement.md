Preprocessors like Sass (and now plain CSS) let you **nest** rules. Before browsers supported nesting, a build step flattened it. Write that step.

Each line of the input is one of:

- `SELECTOR {`: opens a rule,
- `}`: closes the most recent open rule,
- a declaration like `color: red;`, which belongs to the innermost open rule.

Lines may have leading spaces. A nested selector combines with its parent's **full** selector:

- if it contains `&`, every `&` is replaced by the parent's selector (`&:hover` inside `.btn` becomes `.btn:hover`),
- otherwise it becomes a descendant: `parent child` (`.title` inside `.card` becomes `.card .title`).

Return one line per rule **that has at least one declaration**, in the order the rules were opened, formatted as `selector { decl1 decl2 }`: the declarations joined by single spaces.

## Constraints

- `1 <= lines.length <= 500`; braces are balanced; selectors contain no commas.
