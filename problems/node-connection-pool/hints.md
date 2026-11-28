## Hint

Keep, for each client, the time it becomes free. Each query is then a scan over at most `max` clients.

## Hint

In `pg`, `pool.query()` borrows and returns a client for you. For a transaction you must `pool.connect()` and release the client yourself, or the pool runs out.
