## Hint

A mask `(1 << width) - 1` selects the bits you are allowed to flip.

## Hint

`(n ^ mask) & mask` flips only those bits and discards anything above `width`.
