## Hint

Keep an object mapping each event name to an array of subscriptions, and mark `once` subscriptions so `emit` can drop them after calling them.

## Hint

`off` removes subscriptions made with `on` only, so a `once` with the same ID stays.
