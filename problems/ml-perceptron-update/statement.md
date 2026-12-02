Labels `y` are in `{-1, +1}`. Let `dot = dot(w, x) + bias`. If `y * dot <= 0`, apply `w += lr * y * x` element-wise and `bias += lr * y`.

Return the updated weight vector **concatenated with** `bias` as the last element: `[w0, w1, ..., bias]`.

## Constraints

- `y` is `-1` or `1`
- `len(w) == len(x)`
