`users` rows are `[id]`; `orders` rows are `[id, user_id, amount]` (an order's `user_id` may not match any user). Compute

```sql
SELECT users.id, orders.id, orders.amount
FROM users <kind> JOIN orders ON orders.user_id = users.id;
```

for `kind` = `INNER`, `LEFT`, `RIGHT` or `FULL`, writing `NULL` as `-1`:

- **INNER**: every matching pair `[user, order, amount]`.
- **LEFT**: those, plus `[user, -1, -1]` for each user with no orders.
- **RIGHT**: the matching pairs, plus `[-1, order, amount]` for each order with no user.
- **FULL**: everything from LEFT and RIGHT.

Sort the result: for `RIGHT`, by order id (then user id); otherwise rows with a user first, by user id then order id (where an unmatched user's `-1` order sorts first), then the orphan orders by order id.

## Constraints

- Up to 2000 users and 2000 orders; ids are unique positive numbers.
