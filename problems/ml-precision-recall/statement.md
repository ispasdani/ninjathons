Binary labels use only `0` (negative) and `1` (positive). For aligned arrays `yTrue` and `yPred`, compute **precision** `TP / (TP + FP)` and **recall** `TP / (TP + FN)` as floats, then return

`[floor(10000 * precision), floor(10000 * recall)]` (milli-ratios).

If a denominator is zero, that metric is `0`.

## Constraints

- `1 <= n <= 10^4`
- Each label is `0` or `1`
