Reading is half the job; the other half is changing data.

## INSERT

```sql
INSERT INTO people (name, age) VALUES ('Ana', 34);

INSERT INTO people (name, age) VALUES
  ('Ben', 17),
  ('Cho', 40);
```

Always list the columns, so the statement doesn't break when a column is added. Omitted columns get their `DEFAULT` (or NULL). If a constraint fails (a duplicate key, a missing `NOT NULL` value) the whole statement is rejected.

`RETURNING` gives you back what was inserted, including generated ids:

```sql
INSERT INTO people (name, age) VALUES ('Dev', 29) RETURNING id;
```

## UPDATE

```sql
UPDATE people SET age = 18 WHERE name = 'Ben';
UPDATE products SET price = price * 1.05, updated_at = now() WHERE category = 'tea';
```

## DELETE

```sql
DELETE FROM sessions WHERE expires_at < now();
```

## The WHERE you forgot

`UPDATE people SET age = 0;` updates **every row**. `DELETE FROM orders;` deletes every order. The database will happily do it. Habits that save you:

1. Write the `WHERE` first, as a `SELECT`, and check it returns exactly the rows you mean: `SELECT * FROM people WHERE name = 'Ben';`
2. Then change `SELECT *` into `UPDATE … SET …` or `DELETE`, keeping the same `WHERE`.
3. Read the result count the database prints (`UPDATE 1`, `DELETE 3`). If it's not what you expected, and you're in a transaction (next lesson), roll back.

The exercise has you implement these statements and their counts, including what happens without a `WHERE`.

## Upserts

"Insert, or update if it already exists" is common enough to have its own syntax:

```sql
INSERT INTO page_views (page, views) VALUES ('/pricing', 1)
ON CONFLICT (page) DO UPDATE SET views = page_views.views + 1;
```

It relies on a `UNIQUE` constraint (or primary key) to detect the conflict, and is safe even when two requests arrive at the same moment, unlike "select, then insert or update" in application code.

## Parameters, always

When values come from users, never paste them into SQL strings:

```js
// Never: an attacker can type '; DROP TABLE people; --
db.query(`DELETE FROM people WHERE name = '${name}'`);

// Always: the value is sent separately and can't change the query
db.query("DELETE FROM people WHERE name = $1", [name]);
```

This is how **SQL injection** is prevented, one of the oldest and most damaging security bugs. You'll use parameterised queries in every Node lesson that touches a database.
