Postgres spells the same decisions as SQL. `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `REFERENCES ... ON DELETE RESTRICT`. `integer` and `int` are the same type. `timestamp with time zone` is `timestamptz`.

The picture is still the DBML model. Your `CREATE TABLE` is accepted when it parses to that model, not when the spacing matches.

```sql
CREATE TABLE notes (
  id integer PRIMARY KEY,
  body text NOT NULL
);
```
