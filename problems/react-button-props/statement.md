A design system's `Button` component turns its props into a class name. Write that logic.

`propsJson` is the props object. Destructure it with these defaults: `variant = "primary"`, `size = "md"`, `disabled = false`, `fullWidth = false`, and an optional `className`.

Return the classes joined by single spaces: `btn`, `btn-VARIANT`, `btn-SIZE`, then `btn-block` if `fullWidth` is truthy, `is-disabled` if `disabled` is truthy, then `className` if it's truthy.

Remember how defaults work in JavaScript: they apply only when a value is **`undefined`** (missing). A prop passed as `null` stays `null`. JSON has no `undefined`, so a missing key is the only way to get the default here.
