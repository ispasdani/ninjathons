Tests that share a database can break each other: one test's inserted rows make another's counts wrong. Simulate a test suite against a database with two tables, `users` and `posts`, both starting empty, under one of four **isolation strategies**:

- `none`: every test runs against the same database; changes accumulate.
- `truncate`: before each test, both tables are emptied.
- `seed`: before each test, the tables are reset to 2 users and 0 posts.
- `transaction`: each test runs inside a transaction that's rolled back afterwards, so its changes never persist (the database stays as it was at the start: empty).

Each test is `NAME; STEP; STEP …` with steps `insert TABLE N`, `delete TABLE N` (never below 0) and `expect TABLE N`. A test fails at its first expectation that doesn't hold (its later steps still run, and still change the database). Output `NAME: pass` or `NAME: FAIL (expected N TABLE, found M)` for each test, in order.
