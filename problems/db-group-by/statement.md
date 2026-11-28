Each row of `rows` is `[category, amount]`. Compute:

```sql
SELECT category, COUNT(*), SUM(amount), MIN(amount), MAX(amount)
FROM sales
GROUP BY category
HAVING COUNT(*) >= :minCount
ORDER BY category;
```

Return one row per remaining group: `[category, count, sum, min, max]`.

## Constraints

- Up to 10^5 rows; categories from 0 to 10^6; amounts from −10^4 to 10^4.
