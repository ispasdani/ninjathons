Standard sigmoid `σ(x) = 1 / (1 + exp(-x))` on integer `x`. Return `floor(10000 * σ(x))`.

For `x > 30` return `10000`; for `x < -30` return `0` (saturation clamp).

## Constraints

- `-10^4 <= x <= 10^4`
