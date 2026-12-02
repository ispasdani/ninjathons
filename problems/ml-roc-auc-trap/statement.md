Binary labels `0/1`. Compute AUC via the Mann–Whitney rank formula on `scores` (average ranks for ties). Return `floor(10000 * AUC)`.

If there are no positives or no negatives, return `0`.

## Constraints

- Equal-length arrays
- Labels are `0` or `1`
