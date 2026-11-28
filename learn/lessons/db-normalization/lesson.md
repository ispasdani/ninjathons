A spreadsheet often has everything in one big table:

| order | customer | email | product | price |
|---|---|---|---|---|
| 1 | Ana | ana@x.com | Mug | 12.00 |
| 2 | Ana | ana@x.com | Tea | 6.50 |
| 3 | Ben | ben@x.com | Mug | 12.00 |

It works, until it doesn't. **Normalisation** is the process of splitting data into tables so that each fact is stored **once**.

## The anomalies

- **Update anomaly**: Ana changes her email. Updating it means changing every one of her rows; miss one and the database now holds two emails for her, with no way to tell which is right.
- **Insert anomaly**: you can't record a new product until someone orders it, because products only exist inside orders.
- **Delete anomaly**: delete Ben's only order and you lose the fact that Ben is a customer at all.

The exercise has you hunt for the first kind: customers with more than one email, and products with more than one price, in a table like the one above.

## The normal forms

Database theory defines a series of **normal forms**. The first three cover almost every practical case.

1. **First normal form (1NF)**: every cell holds one value. No lists in a cell ("Mug, Tea"), no repeating columns (`product1`, `product2`, `product3`). Put repeated things in their own rows.
2. **Second normal form (2NF)**: every non-key column depends on the **whole** primary key. In an `order_lines` table keyed by `(order_id, product_id)`, the product's name depends only on `product_id`, so it belongs in `products`.
3. **Third normal form (3NF)**: non-key columns depend **only** on the key, not on other non-key columns. In `orders`, the customer's email depends on the customer, not the order, so it belongs in `customers`.

A popular summary: every column should depend on "the key, the whole key, and nothing but the key".

## The normalised design

```text
customers(id, name, email)
products(id, name, price)
orders(id, customer_id → customers, created_at)
order_lines(order_id → orders, product_id → products, quantity, unit_price)
```

Each fact now lives in one place. Ana's email is one cell. A product can exist before anyone buys it.

Notice `unit_price` on `order_lines`: the price **at the time of the order** is a different fact from the product's current price, so storing it is correct, not duplication. When prices change, old orders keep the price that was actually paid.

## Denormalising on purpose

Normalised data needs joins to read, and very busy read-heavy systems sometimes copy data on purpose: a cached `order_count` on customers, a search table with everything flattened. That's fine as a deliberate, documented decision with a plan to keep the copies in sync. Start normalised; denormalise only when you've measured a need.
