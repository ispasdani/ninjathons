An order and its lines are different facts. Write the schema. The target diagram stays hidden.

- `orders`: `id` integer primary key, `customer_name` text required, `ordered_at` timestamptz required.
- `order_lines`: `id` integer primary key, `order_id` integer required, `sku` text required, `quantity` integer required, `unit_price` numeric required.
- A line belongs to one order. Deleting the order deletes its lines.
