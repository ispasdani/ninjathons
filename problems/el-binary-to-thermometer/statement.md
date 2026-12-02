Thermometer codes encode an integer with `width` bits: the first `k` positions are `1`, the rest `0`, where `k` is `n` clamped to `[0, width]`.

Return an array of length `width`.

## Constraints

- `0 <= width <= 100`
- `-10^3 <= n <= 10^3` (only the clamped value matters)
