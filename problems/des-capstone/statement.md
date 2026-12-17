Design the schema for monthly sales by customer. The target diagram stays hidden.

- `customers`: `id` integer primary key, `name` text required.
- `products`: `id` integer primary key, `name` text required.
- Enum `order_status` with values `open`, `paid`, `cancelled`, in that order.
- `orders`: `id` integer primary key, `customer_id` integer required, `ordered_at` timestamptz required, `status` of type `order_status` required. Index `(customer_id, ordered_at)`, not unique. Deleting a customer is refused while an order points at them.
- `order_lines`: `id` integer primary key, `order_id` integer required, `product_id` integer required, `quantity` integer required and greater than zero, `unit_price` numeric required. Deleting an order deletes its lines. Deleting a product is refused while a line points at it.
