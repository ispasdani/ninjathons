`SELECT` reads data. You'll write more `SELECT`s than any other statement.

```sql
SELECT name, price
FROM products
WHERE stock > 0 AND price >= 400
ORDER BY price DESC
LIMIT 10;
```

## The clauses

- **`SELECT`**: which columns. `*` means all of them (handy when exploring, but list columns in application code, so adding a column doesn't change what your code receives).
- **`FROM`**: which table.
- **`WHERE`**: which rows. Comparisons: `=`, `<>` (or `!=`), `<`, `<=`, `>`, `>=`. Combine with `AND`, `OR` and `NOT`, and use brackets when mixing them.
- **`ORDER BY`**: sort by one or more columns, `ASC` (the default) or `DESC`. Without it, rows come back in **no guaranteed order**: never rely on the order of an unsorted query.
- **`LIMIT`** / **`OFFSET`**: return at most N rows, optionally skipping some first. `LIMIT 20 OFFSET 40` is page three of twenty-per-page results.

## More ways to filter

```sql
WHERE price BETWEEN 100 AND 500          -- inclusive at both ends
WHERE category IN ('tea', 'coffee')
WHERE name LIKE 'Mug%'                   -- % is any run of characters, _ is one character
WHERE deleted_at IS NULL                 -- never "= NULL"
```

`NULL` is not equal to anything, not even `NULL`: `x = NULL` is never true. Always use `IS NULL` and `IS NOT NULL`.

## The order clauses run in

You write `SELECT … FROM … WHERE … ORDER BY … LIMIT`, but the database evaluates them roughly as:

1. `FROM`: start with the table's rows,
2. `WHERE`: keep the ones that match,
3. `SELECT`: compute the output columns,
4. `ORDER BY`: sort,
5. `LIMIT`: keep the first N.

That explains a few rules: you can't use a column alias from `SELECT` in `WHERE` (it doesn't exist yet), and `LIMIT` applies **after** sorting, so `ORDER BY price DESC LIMIT 3` really is the three most expensive. The exercise has you run these steps yourself.

## Computed columns

```sql
SELECT name, price * quantity AS line_total, UPPER(name) AS shout
FROM order_lines;
```

`AS` names the result column. Databases have many functions: string, date, maths and more.

## Practise

The best way to learn SQL is to write lots of it. Interactive sites with a sample database (SQLBolt, SQL Murder Mystery, the PostgreSQL tutorial's sample DVD rental database) let you practise in the browser. Do at least a few dozen queries before moving on.
