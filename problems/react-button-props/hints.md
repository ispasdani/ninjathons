## Hint

`const { variant = "primary", size = "md" } = props;` gives you defaults in one line.

## Hint

`null` doesn't trigger a default, so `variant: null` makes `btn-null`, which is why some components treat `null` and `undefined` the same with `??` instead.
