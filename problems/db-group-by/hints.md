## Hint

One pass with a map from category to running totals; then filter by count and sort by category.

## Hint

`WHERE` filters rows **before** grouping; `HAVING` filters groups **after**. That's why a condition on `COUNT(*)` can only go in `HAVING`.
