Moving money from one account to another is two updates: subtract from one, add to the other. If the server crashes between them, money vanishes. If another request reads in between, it sees an inconsistent state. **Transactions** solve both.

```sql
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
```

Everything between `BEGIN` and `COMMIT` happens **together or not at all**. `ROLLBACK` instead of `COMMIT` undoes all of it.

## ACID

Transactions in a relational database are:

- **Atomic**: all or nothing. A failure part-way through undoes the earlier statements.
- **Consistent**: constraints hold before and after. If the first update would make a balance negative and violates a `CHECK (balance >= 0)`, the statement fails, and the transaction can't be committed.
- **Isolated**: other connections don't see your uncommitted changes. Until you commit, the rest of the world sees the old balances.
- **Durable**: once committed, it survives a crash or a power cut.

## When a statement fails

In PostgreSQL, after any error inside a transaction, the transaction is **aborted**: every following statement is refused ("current transaction is aborted, commands ignored until end of transaction block"), and `COMMIT` actually rolls back. You can't half-succeed. The exercise models exactly that behaviour.

Outside an explicit transaction, every statement is its own tiny transaction (**autocommit**).

## Transactions from application code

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
  client.release();
}
```

All statements must run on the **same connection**: the transaction belongs to the connection. ORMs wrap this pattern for you (`prisma.$transaction(...)`).

## Concurrency

Two people buying the last ticket at the same moment: both read "1 left", both buy. Transactions plus the right technique prevent it:

- Let the database check: `UPDATE tickets SET left = left - 1 WHERE id = 7 AND left > 0` and look at the row count.
- Lock the row while deciding: `SELECT … FOR UPDATE`.
- Use a stricter **isolation level** (`SERIALIZABLE`) and retry when the database reports a conflict.

## Keep them short

A transaction holds locks until it ends. Don't wait for user input, call slow external APIs or run long computations inside one. Do the slow work first, then open the transaction, write, and commit.
