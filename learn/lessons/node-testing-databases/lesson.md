Mocking the database makes tests fast but blind: they can't catch a wrong query, a missing index on a unique column, or a migration that breaks something. Most back-end tests are more valuable against a **real database**, set up just for tests.

## A test database

- Use a **separate** database (`DATABASE_URL` from a `.env.test`), never your development or production one.
- Apply migrations before the test run (`prisma migrate reset --force` or `migrate deploy`).
- In CI, start PostgreSQL as a service container, or use **Testcontainers** to start one from the test code itself.

## The isolation problem

Tests that share a database leak into each other. Test A inserts two users; test B expects to find exactly one user and fails, but only when run after A. Such tests pass alone, fail together, and erode trust in the suite. The exercise simulates a suite under different strategies so you can see which tests break.

## Strategies

| Strategy | How | Trade-offs |
|---|---|---|
| **Transaction per test** | `BEGIN` before each test, `ROLLBACK` after | fast, perfectly clean; the app must use the test's connection, and code that opens its own transactions needs care |
| **Truncate** | `TRUNCATE … RESTART IDENTITY CASCADE` before each test | simple and realistic; slower with many tables |
| **Seed** | reset to a known fixture before each test | tests can rely on shared baseline data; resetting costs time |
| **Unique data** | each test creates its own uniquely named records and only looks at those | no cleanup needed; counts of "all rows" aren't reliable |

Pick one and apply it everywhere, in a `beforeEach` hook.

## Factories

Instead of long `INSERT`s in every test, write small helpers:

```js
async function createUser(overrides = {}) {
  return prisma.user.create({ data: { email: `user${++n}@test.dev`, name: "Test", ...overrides } });
}
```

Each test states only the details it cares about.

## Keep it fast

- Run test files in parallel with **one database per worker** (or schema per worker).
- Don't reset more than needed.
- Keep slow end-to-end tests few; most logic can be tested with route tests plus a real database.

A suite that runs in under a minute gets run constantly. One that takes ten gets skipped.
