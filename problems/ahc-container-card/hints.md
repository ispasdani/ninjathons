## Hint

`container-type: inline-size` on a wrapper makes it a container; then `@container (min-width: 420px) { … }` styles its descendants based on the wrapper's width.

## Hint

The rules inside the container query apply to the card in the main column only, because only that slot is at least 420px wide.
