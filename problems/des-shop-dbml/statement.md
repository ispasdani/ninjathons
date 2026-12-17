Write a shop schema from this brief. The target diagram stays hidden.

- `products`: `id` integer primary key, `name` text required, `price` numeric required.
- `carts`: `id` integer primary key, `opened_at` timestamptz required, default `now()`.
- `cart_items`: `id` integer primary key, `cart_id` integer required, `product_id` integer required, `quantity` integer required and greater than zero.
- Deleting a cart deletes its items. Deleting a product is refused while an item points at it.
