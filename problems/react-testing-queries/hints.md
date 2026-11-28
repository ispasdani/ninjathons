## Hint

Separate the two decisions: which elements match (the `By…` part) and what to do with the list (the prefix).

## Hint

`queryBy` exists for asserting something is **absent**: `expect(screen.queryByText("Error")).toBeNull()`. `getBy` would throw instead.
