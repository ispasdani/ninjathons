Apply idempotent updates in order.

For each `(keys[i], values[i])`, if `keys[i]` was already applied, append the **previous stored value** (skip re-applying). Otherwise store and append `values[i]`.

## Constraints

- `1 <= keys.length <= 10^4`, equal length with `values`
