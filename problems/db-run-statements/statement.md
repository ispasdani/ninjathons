Run statements against a `people(id INTEGER PRIMARY KEY, name TEXT, age INTEGER)` table, which starts empty, and report what a database client would print.

| Statement | Effect | Output |
|---|---|---|
| `INSERT ID NAME AGE` | adds a row | `INSERT 1`, or `error: duplicate key ID` |
| `UPDATE COL=VALUE [WHERE …]` | sets the column on every matching row | `UPDATE N` (rows matched) |
| `DELETE [WHERE …]` | removes matching rows | `DELETE N` |
| `SELECT [WHERE …]` | | matching rows by id as `id:name:age` separated by spaces, or `(0 rows)` |

`WHERE` holds conditions joined by ` AND `, each `COL OP VALUE` with no spaces (`age>=18`, `name=ana`) and `OP` one of `=`, `!=`, `<`, `>`, `<=`, `>=`. `id` and `age` compare as numbers, `name` as text. A statement with no `WHERE` applies to **every** row (the classic way to update a whole table by accident).

An `UPDATE` of `id` must keep the primary key unique: if it would give two rows the same id, nothing changes and the output is `error: duplicate key VALUE`.

## Constraints

- Up to 2000 statements.
