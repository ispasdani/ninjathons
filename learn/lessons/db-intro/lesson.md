Every app you've built so far forgets everything when the page reloads, unless it saved something to `localStorage`, which lives in one browser on one device. Real apps keep data on a server, shared between all their users, safe across crashes, and searchable in milliseconds. That's the job of a **database**.

## Relational databases

The most widely used kind is the **relational** database: PostgreSQL, MySQL, SQLite, SQL Server. Data lives in **tables**:

| id | name | email | joined |
|---|---|---|---|
| 1 | Ana | ana@example.com | 2026-01-15 |
| 2 | Ben | ben@example.com | 2026-03-02 |

- A **table** holds one kind of thing: users, orders, products.
- Each **row** is one of them; each **column** is one attribute.
- Every column has a **type**: `INTEGER`, `TEXT`, `BOOLEAN`, `DATE`, `NUMERIC`, `TIMESTAMP`… The database refuses values of the wrong type.

Tables are linked through ids: an `orders` table has a `user_id` column pointing to a row in `users`. Those links are the "relations".

## Defining a table

```sql
CREATE TABLE users (
  id      INTEGER PRIMARY KEY,
  name    TEXT NOT NULL,
  email   TEXT NOT NULL UNIQUE,
  active  BOOLEAN DEFAULT true,
  joined  DATE NOT NULL
);
```

**Constraints** are rules the database enforces on every write:

- `NOT NULL`: a value is required. `NULL` means "no value" (unknown or missing), which isn't the same as `0` or an empty string.
- `UNIQUE`: no two rows can share the value. Two `NULL`s don't count as duplicates.
- `PRIMARY KEY`: unique and not null: the row's identity.
- `DEFAULT`: the value used when none is given.
- `CHECK (price >= 0)`: any rule you can write as a condition.

Constraints are your last line of defence. Even if a bug in your app tries to save a user without an email, the database says no. The exercise has you check rows against types and constraints the way a database would.

## SQL

You talk to relational databases in **SQL** (Structured Query Language). It's **declarative**: you describe *what* you want, and the database works out *how* to get it efficiently.

```sql
SELECT name, email FROM users WHERE active = true ORDER BY joined;
```

The same few statements work, with small differences, in PostgreSQL, MySQL and SQLite.

## Other kinds of database

- **Document** databases (MongoDB, Firestore) store JSON-like documents, with flexible structure.
- **Key-value** stores (Redis) are extremely fast lookups by key, often used for caches and sessions.
- **Search engines** (Elasticsearch), **graph** databases, **time-series** databases, each for a particular kind of data.

Relational databases are the right default for most apps: structured data, relationships, consistency guarantees, and decades of tooling. This course uses PostgreSQL in its examples.

## Trying it

Install PostgreSQL locally (or use a free hosted database), open `psql` or a GUI such as DBeaver or TablePlus, and create the table above. Insert a few rows, then try inserting a row that breaks a constraint and read the error.
