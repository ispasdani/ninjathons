Treat integer targets and predictions as real values. With `n` paired samples,

`MSE = (1/n) Σ (yTrue - yPred)²` and `MAE = (1/n) Σ |yTrue - yPred|`.

Return `[floor(1000 * MSE), floor(1000 * MAE)]`.

## Constraints

- `1 <= n <= 10^4`
- Values fit in 32-bit signed ints
