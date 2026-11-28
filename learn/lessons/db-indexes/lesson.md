Without help, finding rows means scanning the whole table: every row checked against your `WHERE`. For a thousand rows that's instant. For fifty million, it's seconds per query, and the database slows down for everyone. **Indexes** fix that.

## What an index is

An index is a separate, **sorted** structure of a column's values, each pointing to its row, like the index at the back of a book. Most databases use **B-trees**: balanced trees with many keys per node, so even a billion values are only a handful of levels deep.

With an index on `email`:

- `WHERE email = 'ana@example.com'` goes straight to the right entry: a few steps instead of millions.
- **Range queries** work too, because the index is sorted: `WHERE created_at BETWEEN '2026-11-01' AND '2026-11-30'` finds the first matching entry and reads forward until the last. Counting a range becomes two lookups. That's what the exercise has you build: a sorted index and binary searches, against a test where scanning is far too slow.
- `ORDER BY created_at LIMIT 20` can read the first twenty entries in order, with no sorting at all.

```sql
CREATE INDEX orders_created_at_idx ON orders (created_at);
```

Primary keys and `UNIQUE` columns get an index automatically.

## What to index

- Columns used in `WHERE` clauses of frequent queries.
- **Foreign keys**, which are used in joins. PostgreSQL does **not** index them automatically.
- Columns you sort by on large tables.

## Composite indexes

```sql
CREATE INDEX orders_customer_created_idx ON orders (customer_id, created_at);
```

This index is sorted by `customer_id`, then by `created_at` within each customer, so it serves `WHERE customer_id = 7 ORDER BY created_at DESC` perfectly. It also serves queries on `customer_id` alone, but **not** queries on `created_at` alone, just as a phone book sorted by surname then first name doesn't help you find everyone called "Ana".

## Checking with EXPLAIN

```sql
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 7;
```

shows the database's plan: a **Seq Scan** (reading the whole table) or an **Index Scan**, with how long each step took. When a query is slow, `EXPLAIN` is the first thing to run.

## Indexes cost something

- Every `INSERT`, `UPDATE` and `DELETE` must also update every index on the table.
- They take disk space and memory.
- An index on a column with few distinct values (a boolean) rarely helps; the database may ignore it.
- Wrapping the column in a function defeats the index: `WHERE LOWER(email) = …` can't use an index on `email` (but can use an index on `LOWER(email)`).

Add indexes for the queries you actually run, check with `EXPLAIN`, and remove ones nothing uses.
