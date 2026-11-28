Run a simple query on a table of whole numbers, the way a database executes:

```sql
SELECT <select> FROM t WHERE <where> ORDER BY <orderBy> LIMIT <limit>;
```

- `columns` names the table's columns; `rows` holds its rows in storage order.
- `where` is empty (no filter) or conditions joined by ` AND `, each `COLUMN OP NUMBER` with `OP` one of `=`, `!=`, `<`, `<=`, `>`, `>=`.
- `orderBy` is empty (keep storage order) or `COLUMN ASC` / `COLUMN DESC`. Rows that tie keep their storage order.
- `limit` is `-1` for no limit, otherwise the most rows to return.
- `select` is `["*"]` (all columns, in table order) or a list of column names.

Apply the clauses in the order a database does: filter, then sort, then limit, then pick the columns. Return the result rows.

## Constraints

- Up to 10 columns and 2000 rows.
