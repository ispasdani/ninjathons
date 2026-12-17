An order should point at a customer, not store the customer's name again. The target diagram stays hidden.

- `customers`: `id` integer primary key, `name` text required.
- `orders`: `id` integer primary key, `customer_id` integer required, `ordered_at` timestamptz required.
- Deleting a customer is refused while an order points at them.
- There is no `customer_name` column.
