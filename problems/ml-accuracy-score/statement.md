Given parallel label arrays `yTrue` and `yPred` of equal length `n` (at least 1), count how many positions match and return **milli-accuracy**:

`floor(10000 * correct / n)`.

Integer division toward zero matches `floor` here because the product is non-negative.

## Constraints

- `1 <= n <= 10^4`
- Labels are integers (class ids or arbitrary matching values)
