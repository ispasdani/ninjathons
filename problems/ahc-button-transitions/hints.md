## Hint

`transition: background-color 200ms ease, transform 150ms ease-out` lists two transitions, separated by a comma.

## Hint

Put the transition on the element's normal state, not on `:hover`, so it animates both into and out of the hover state.

## Hint

Avoid `transition: all`: it animates properties you didn't mean to, and makes the browser do more work.
