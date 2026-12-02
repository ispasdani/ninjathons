For each class label in `labels` (values in `0..nClasses-1`), append a length-`nClasses` one-hot row with a single `1` at the label column.

Concatenate rows in label order; flatten row-major into one array of length `labels.length * nClasses`.

## Constraints

- `1 <= labels.length <= 10^3`
- `1 <= nClasses <= 32`
