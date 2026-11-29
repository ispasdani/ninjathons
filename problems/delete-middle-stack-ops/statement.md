Simulate a stack stored bottom-to-top in an array (index `0` is bottom, `-1` is top).

Operation codes:

- `0` — push next value from `vals`
- `1` — pop top — append popped value to output
- `2` — delete middle — remove the element at index `len // 2` counting from the bottom (`0`-indexed), with no output
- `3` — peek — append current top to output

Return outputs from `pop` and `peek` in order.

## Constraints

- Stack is non-empty whenever `pop`, `deleteMiddle`, or `peek` is invoked
- `vals` length equals push count in `ops`
