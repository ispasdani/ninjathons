## Hint

In React this is **derived state**: compute it from the data and the controls during render, rather than storing the filtered list in state as well.

## Hint

`[...products].sort(…)` sorts a copy; `products.sort(…)` would reorder the original array, a classic bug when the array is state or props.
