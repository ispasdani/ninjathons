## Hint

`rem` is relative to the `html` element's font size; `em` is relative to the element's own (or, for `font-size`, its parent's).

## Hint

The checks compare computed pixels, so `2.5rem` and `45px` both pass when the root is 18px; but only the relative units keep working if the root changes.
