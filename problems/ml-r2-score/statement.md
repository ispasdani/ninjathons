Coefficient of determination on integer targets:

`R² = 1 - SS_res / SS_tot`, where `SS_res = Σ (yTrue - yPred)²` and `SS_tot = Σ (yTrue - mean(yTrue))²`.

Return `floor(10000 * R²)`. If `SS_tot == 0` (zero variance in `yTrue`), return `0`.

## Constraints

- `1 <= n <= 10^4`
