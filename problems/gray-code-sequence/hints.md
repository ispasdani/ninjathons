## Hint

Start with `[0, 1]` for `n = 1` and reflect-and-prefix for each additional bit.

## Hint

`[ (x << 1) for x in prev ] + [ (x << 1) | 1 for x in reversed(prev) ]`.
