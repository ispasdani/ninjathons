Return exponential backoff delays: `[baseMs * 2^i for i in 0 .. attempts-1]`. Empty when `attempts == 0`.

## Constraints

- `0 <= attempts <= 20`
- `1 <= baseMs <= 10^6`
