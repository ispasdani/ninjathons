Almost every React project uses a tiny helper (often called `clsx` or `classnames`) to build `className` strings from conditions. Write it.

`argsJson` is a JSON array of arguments. Go through them in order and collect class names:

- a non-empty **string** or a non-zero **number**: add it (as text),
- an **object**: add each key whose value is truthy, in key order,
- an **array**: handle its elements the same way, recursively,
- anything falsy (`false`, `null`, `0`, `""`): skip it.

Return the names joined by single spaces.

## Constraints

- Up to 200 arguments, nested at most 5 deep.
