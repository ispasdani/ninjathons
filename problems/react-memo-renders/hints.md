## Hint

Build a list of children for each component, then recurse from the owner, passing whether the parent rendered.

## Hint

`memo` only helps if the props really stay the same. Passing a new object or arrow function on every render defeats it, which is why `useCallback` and `useMemo` exist.
