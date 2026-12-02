Given training points `trainX`, labels `trainY`, a query vector `query`, and neighbor count `k` (at most `len(trainX)`), find the `k` training rows with smallest **L1** distance to `query` (break ties by smaller training index).

Return the **majority label** among those neighbors; ties go to the **smallest label**.

## Constraints

- `trainX` rows match `query` length
- `1 <= k <= len(trainX)`
- Distances and labels fit in 32-bit ints
