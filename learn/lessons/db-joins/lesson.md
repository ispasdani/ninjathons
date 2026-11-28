Related data lives in separate tables (users, orders, products) so that each fact is stored once. **Joins** put it back together in a query.

```sql
SELECT users.name, orders.id, orders.total
FROM orders
JOIN users ON users.id = orders.user_id;
```

For each order, the database finds the user whose `id` matches the order's `user_id`, and produces a combined row.

## The kinds of join

Take users 1, 2 and 3, and orders for users 1, 1, 3 and a stray order for user 9 (who doesn't exist).

| Join | Keeps |
|---|---|
| `INNER JOIN` (or just `JOIN`) | only pairs that match: user 1's two orders, user 3's order |
| `LEFT JOIN` | every row of the **left** table, with NULLs where nothing matched: also user 2, with NULL order columns |
| `RIGHT JOIN` | every row of the **right** table: also the stray order, with NULL user columns |
| `FULL JOIN` | everything from both sides |

`LEFT JOIN` is the one you'll use most after `INNER`: "all users and their orders, **including** users with no orders".

```sql
-- Users who have never ordered
SELECT users.name
FROM users
LEFT JOIN orders ON orders.user_id = users.id
WHERE orders.id IS NULL;
```

`RIGHT JOIN` is just a `LEFT JOIN` with the tables swapped; most people write `LEFT` and order the tables to suit.

The exercise has you compute all four for the same data, which is the surest way to remember the difference.

## Aliases

```sql
SELECT u.name, o.total, p.title
FROM orders o
JOIN users u    ON u.id = o.user_id
JOIN products p ON p.id = o.product_id;
```

Short aliases keep multi-join queries readable. When two tables have a column with the same name, qualify it (`u.id`, `o.id`).

## Joins and counts

A join produces one row **per match**. Joining users to orders turns a user with five orders into five rows. Combine with `GROUP BY` to summarise:

```sql
SELECT u.name, COUNT(o.id) AS orders, COALESCE(SUM(o.total), 0) AS spent
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.name;
```

`COUNT(o.id)` (not `COUNT(*)`) gives 0 for users without orders, because it skips the NULLs that the left join produced.

## Common mistakes

- **Forgetting the join condition** produces every combination of rows (a "cartesian product"): 1,000 users × 10,000 orders = 10 million rows.
- **Putting a condition on the right table in `WHERE`** turns a `LEFT JOIN` back into an inner join, because the NULL rows fail the condition. Put such conditions in the `ON` clause instead.
- **Joining two "many" tables at once** (orders and reviews of the same user) multiplies the rows and inflates sums. Aggregate separately, then join.
