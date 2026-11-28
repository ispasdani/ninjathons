You can now run queries. This lesson covers what makes database code solid in production.

## Pools

Opening a connection to PostgreSQL takes time (a network round trip, authentication, memory on the server), and the database can only handle a limited number of connections. A **pool** keeps a few connections open and lends them out:

```js
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,                       // at most 10 connections
  idleTimeoutMillis: 30_000,     // close connections idle for 30 s
});
```

`pool.query()` borrows a free client, runs the query and returns it. When all clients are busy, the next query **waits** in line until one is free. The exercise simulates a pool, to show how queries queue when there are more of them than connections.

Size the pool for the database, not for traffic: many hosted databases allow only 20–100 connections in total, shared by every server instance.

## Transactions need one client

A transaction belongs to a connection, so every statement in it must use the **same** client. `pool.query` might give each statement a different one. Check out a client explicitly:

```js
const client = await pool.connect();
try {
  await client.query("BEGIN");
  await client.query("UPDATE accounts SET balance = balance - $1 WHERE id = $2", [amount, from]);
  await client.query("UPDATE accounts SET balance = balance + $1 WHERE id = $2", [amount, to]);
  await client.query("COMMIT");
} catch (err) {
  await client.query("ROLLBACK");
  throw err;
} finally {
  client.release(); // always: a client never released is lost to the pool forever
}
```

Forgetting `release()` is a classic leak: after ten requests the pool is empty and the app freezes.

## Rows and types

`query` returns `{ rows, rowCount }`. Each row is an object keyed by column name. Watch the types: `BIGINT` and `NUMERIC` come back as **strings** (JavaScript numbers can't hold them exactly); timestamps come back as `Date` objects. Use `snake_case` in SQL and alias columns (`created_at AS "createdAt"`) or convert them in your data module, so the rest of the app sees normal JavaScript.

## Handling errors

Database errors carry a `code`. Turn the ones you expect into helpful responses:

```js
try {
  await addUser(email);
} catch (err) {
  if (err.code === "23505") return res.status(409).render("signup", { error: "That email is already registered." });
  throw err;
}
```

`23505` is a unique violation, `23503` a foreign-key violation. Let unexpected errors reach your error handler.

## Shutting down

When the process stops, close the pool (`await pool.end()`) so in-flight queries finish and connections close cleanly. Hosting platforms send `SIGTERM` before stopping your app; listen for it.
