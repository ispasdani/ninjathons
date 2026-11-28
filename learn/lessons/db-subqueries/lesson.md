A **subquery** is a `SELECT` inside another statement. It lets one query use the result of another.

## In WHERE

```sql
-- Products more expensive than average
SELECT name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);

-- Customers who ordered in November
SELECT name FROM customers
WHERE id IN (SELECT customer_id FROM orders WHERE created_at >= '2026-11-01');
```

A subquery that returns one value can be compared with `=`, `>` and so on; one that returns a column works with `IN`.

## Correlated subqueries

A subquery can refer to the **outer** row:

```sql
-- Employees paid more than the average of their own department
SELECT e.name, e.department, e.salary
FROM employees e
WHERE e.salary > (
  SELECT AVG(salary) FROM employees WHERE department = e.department
);
```

Conceptually it runs once per outer row, with `e.department` filled in each time. Databases usually optimise this into something smarter: compute each department's average once, then compare. That's exactly how you'll solve the exercise.

## EXISTS

```sql
-- Products that have at least one review
SELECT p.name FROM products p
WHERE EXISTS (SELECT 1 FROM reviews r WHERE r.product_id = p.id);
```

`EXISTS` is true if the subquery returns any row. `NOT EXISTS` is the clean way to find things **without** a match.

**Watch out with `NOT IN`:** if the subquery's column contains a single `NULL`, `x NOT IN (…)` is never true, so the query silently returns nothing. Prefer `NOT EXISTS`.

## In FROM

A subquery can act as a temporary table:

```sql
SELECT AVG(order_count)
FROM (SELECT customer_id, COUNT(*) AS order_count FROM orders GROUP BY customer_id) AS per_customer;
```

## Common table expressions

For anything beyond a small subquery, **CTEs** (`WITH`) make queries far more readable, by naming each step:

```sql
WITH per_customer AS (
  SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent
  FROM orders
  GROUP BY customer_id
),
big_spenders AS (
  SELECT * FROM per_customer WHERE spent > 100000
)
SELECT c.name, b.orders, b.spent
FROM big_spenders b
JOIN customers c ON c.id = b.customer_id
ORDER BY b.spent DESC;
```

Read top to bottom like a series of variables. When a query gets long, rewriting it with CTEs is usually the first step to understanding it.

## Window functions, briefly

`AVG(salary) OVER (PARTITION BY department)` computes the department average **alongside** each row without collapsing them, which is another way to solve the exercise's problem in SQL. Window functions (`ROW_NUMBER`, `RANK`, running totals) are worth learning once you're comfortable with everything here.
