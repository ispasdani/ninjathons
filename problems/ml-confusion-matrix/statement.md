Build a class confusion matrix with `nClasses` rows and columns (labels `0 .. nClasses-1`). Cell `(r, c)` counts samples with true label `r` and predicted label `c`.

Flatten **row-major** into an array of length `nClasses^2` (row `r` occupies indices `r * nClasses .. (r+1)*nClasses - 1`).

## Constraints

- `1 <= n <= 10^4`
- `1 <= nClasses <= 32`
- Every label in range
