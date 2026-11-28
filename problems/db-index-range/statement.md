`values` is a column of a large table. For each query `[a, b]`, count the rows with `a <= value <= b`:

```sql
SELECT COUNT(*) FROM t WHERE value BETWEEN :a AND :b;
```

Without an index, each query scans the whole table: with 2 × 10^5 rows and 2 × 10^5 queries that's 4 × 10^10 comparisons. Build an **index** once (a sorted copy, like a B-tree's leaves) and answer each query with two binary searches. If `a > b` the answer is 0.

## Constraints

- Up to 2 × 10^5 values and 2 × 10^5 queries; values and bounds between −10^9 and 10^9.
