Population z-score: `z_i = (x_i - mean) / std` with `mean` and `std` computed as floats (`std` is the square root of population variance).

Return `floor(1000 * z_i)` per element. If `std == 0`, return all zeros.

## Constraints

- `1 <= n <= 10^4`
