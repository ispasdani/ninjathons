One SGD step for linear model `pred = dot(w, x)` with integer weights/features and target `y`.

Error `err = pred - y`. Update each weight:

`w_i' = w_i - floor(lrMilli * err * x_i / 1000)`.

Return the new weight vector (same length as `w`).

## Constraints

- `1 <= len(w) == len(x) <= 32`
- `0 <= lrMilli <= 10^6`
