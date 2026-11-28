Often you don't want rows, you want **summaries**: how many orders today, total revenue per month, the average rating per product.

## Aggregate functions

```sql
SELECT COUNT(*), SUM(total), AVG(total), MIN(total), MAX(total)
FROM orders
WHERE created_at >= '2026-11-01';
```

An aggregate turns many rows into one value. `COUNT(*)` counts rows; `COUNT(column)` counts rows where that column is **not NULL**. `SUM`, `AVG`, `MIN` and `MAX` all ignore NULLs too.

## GROUP BY

To get one summary **per** something, group:

```sql
SELECT category, COUNT(*) AS products, AVG(price) AS avg_price
FROM products
GROUP BY category
ORDER BY category;
```

The rows are split into groups by `category`, and each aggregate is computed per group. One result row per group.

**The rule:** every column in the `SELECT` must either be in the `GROUP BY` or be inside an aggregate. `SELECT category, name, COUNT(*) … GROUP BY category` is an error: which `name` would it show for a group of fifty products?

## HAVING

`WHERE` filters **rows before** grouping. To filter **groups after** grouping (for example, on an aggregate), use `HAVING`:

```sql
SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent
FROM orders
WHERE status = 'paid'          -- rows: only paid orders
GROUP BY customer_id
HAVING COUNT(*) >= 3           -- groups: only repeat customers
ORDER BY spent DESC;
```

The full evaluation order is now: `FROM`, `WHERE`, `GROUP BY`, aggregates, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`.

## Grouping by more than one column

```sql
SELECT date_trunc('month', created_at) AS month, status, COUNT(*)
FROM orders
GROUP BY month, status
ORDER BY month, status;
```

One row per combination.

## DISTINCT

`SELECT DISTINCT country FROM customers` removes duplicate rows; `COUNT(DISTINCT country)` counts different values.

## Let the database do the work

It's tempting to fetch all the rows and add them up in JavaScript. Don't: the database is built for this, can use indexes, and sends back a handful of numbers instead of a million rows. The exercise has you implement grouping yourself, which is the best way to understand what `GROUP BY` and `HAVING` really do.
