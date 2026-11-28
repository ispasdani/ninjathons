A database table has typed columns with constraints, and refuses rows that break them. Check a batch of rows the way the database would.

Each column is `NAME TYPE [NOT_NULL] [UNIQUE]`, with `TYPE` one of `INTEGER`, `TEXT`, `BOOLEAN` or `DATE`. Each row is its values separated by commas (no commas inside values); surrounding spaces are ignored; the value `NULL` means no value.

For each row (numbered from 1), report problems in column order:

- wrong number of values: `row N: expected C values, got K` (and nothing else for that row);
- `NULL` in a `NOT_NULL` column: `row N: COL cannot be NULL`;
- a value that isn't valid for the type: `row N: COL is not a valid TYPE`. `INTEGER`: optional `-` then digits. `BOOLEAN`: `true` or `false`. `DATE`: a real calendar date as `YYYY-MM-DD`. `TEXT`: anything;
- a value already used in an earlier row in a `UNIQUE` column: `row N: duplicate COL VALUE`. (`NULL`s and invalid values are never duplicates.)

Return the problems, or `["ok"]` if there are none.

## Constraints

- Up to 10 columns and 1000 rows.
