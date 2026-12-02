Predict label `1` when `x >= threshold`, else `0`, and compare to binary `ys`. Return milli-accuracy `floor(10000 * correct / n)`.

## Constraints

- `len(xs) == len(ys) >= 1`
- `ys` values are `0` or `1`
