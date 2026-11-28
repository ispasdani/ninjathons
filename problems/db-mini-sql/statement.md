Build a small query engine for a CSV table, and use it to practise SQL.

`header` lists the column names separated by commas; each row lists the values the same way. An empty value is `NULL`. A column is **numeric** if every non-empty value in it is a number (`Number(v)` isn't `NaN`); otherwise it's text.

Support queries of this shape (keywords in capitals, single spaces):

```sql
SELECT cols FROM t [WHERE conditions] [ORDER BY col [ASC|DESC]] [LIMIT n]
```

- `cols` is `*` or column names separated by commas.
- `conditions` are conditions joined by ` AND ` and ` OR `; `AND` binds tighter (split on ` OR ` first). Each condition is one of:
  - `col OP value` with `OP` one of `=`, `!=`, `<>`, `<`, `>`, `<=`, `>=`; `value` is a number or a `'quoted string'`. A `NULL` never matches.
  - `col IS NULL` / `col IS NOT NULL`.
  - `col LIKE 'pattern'`: `%` matches any run of characters, `_` exactly one; case-insensitive; `NULL` never matches.
- `ORDER BY` is stable, ascending by default, with `NULL`s last in both directions.

Return the selected column names joined by `|`, then one line per result row with values joined by `|` (`NULL` for nulls). If the query doesn't fit the shape, return `["error: cannot parse"]`; if it names an unknown column, `["error: no column NAME"]` (the first one found, checking selected columns, then the order column, then the conditions).

## Constraints

- Up to 500 rows of up to 8 columns; values contain no commas or quotes.
