## Hint

Keep the committed balances and, during a transaction, a separate working copy. `COMMIT` replaces the committed balances with the copy; `ROLLBACK` throws the copy away.

## Hint

This all-or-nothing behaviour is the A in ACID: atomicity. A transfer that takes money from one account must never fail to add it to the other.
