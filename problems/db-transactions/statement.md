A bank's accounts table has a `CHECK (balance >= 0)` constraint. Money moves with transfers, sometimes grouped into **transactions** that succeed or fail as a whole.

`balances[i]` is account `i`'s starting balance. Statements:

| Statement | Effect | Output |
|---|---|---|
| `BEGIN` | starts a transaction; changes are kept separate until committed | `BEGIN` (or `error: already in a transaction`) |
| `TRANSFER FROM TO AMOUNT` | moves money | `TRANSFER AMOUNT`, or `error: account FROM would go below 0` |
| `COMMIT` | makes the transaction's changes permanent | `COMMIT`; but if any statement in the transaction failed, the whole transaction is rolled back instead: `ROLLBACK` |
| `ROLLBACK` | discards the transaction's changes | `ROLLBACK` |
| `SHOW` | | the balances as seen right now, separated by spaces |

`COMMIT` and `ROLLBACK` outside a transaction output `error: no transaction`. Inside a transaction, once a transfer has failed, every later `TRANSFER` outputs `error: transaction aborted` until it ends (as in PostgreSQL). Outside a transaction, each transfer commits on its own (autocommit).

Finally output `final …`: the committed balances (an unfinished transaction is discarded).

## Constraints

- Up to 20 accounts and 2000 statements.
