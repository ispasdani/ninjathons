## Hint

Extract the lowest `width` bits with a mask: `(1 << width) - 1`.

## Hint

Build the reversed value bit by bit: shift result left and add `n & 1`, then shift `n` right, repeating `width` times.
