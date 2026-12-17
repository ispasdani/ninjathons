Write both tables as Postgres. An order's `customer_id` is required and references `customers`. Deleting a customer is refused while an order points at them. `ordered_at` is a required `timestamptz`.
