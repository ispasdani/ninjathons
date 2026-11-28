`pg` (node-postgres) takes positional placeholders: `$1`, `$2`… with an array of values. Named parameters (`:email`) are easier to read. Convert one to the other.

Scan `sql` left to right:

- Text inside single quotes is a string literal: copy it unchanged (a `:name` inside is not a parameter).
- `::type` is a PostgreSQL cast: copy it unchanged.
- `:NAME` (a letter or `_`, then letters, digits or `_`) is a parameter. The first new name becomes `$1`, the next `$2`, and so on; a name used again reuses its number.
- Everything else is copied.

`paramsJson` maps names to values. If the SQL uses a name that isn't there, return `["error: missing parameter NAME"]` (the first one met). Otherwise return `[NEW_SQL, VALUES]`, where `VALUES` is the JSON array of values in placeholder order.

The point: values travel **separately** from the SQL, so nothing a user types can change the query.
