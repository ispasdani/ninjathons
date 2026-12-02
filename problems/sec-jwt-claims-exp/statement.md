Validate JWT-style time claims (Unix seconds).

Return `true` when `now >= nbf` (unless `nbf` is `0`, meaning no `nbf` constraint) **and** `now < exp`.

## Constraints

- `0 <= exp, nbf, now <= 10^12`
