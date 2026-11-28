## Hint

Keep the reducer pure: return new objects and arrays, never change `state`. Then the totals are derived from the state, not stored in it.

## Hint

`useReducer(cartReducer, initialState)` plugs this straight into a component, and the same reducer can be tested with no React at all.
