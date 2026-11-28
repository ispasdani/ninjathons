The most valuable tests for a back end send real HTTP requests to your app and check the responses. **Supertest** does this without starting a server on a port.

## Make the app importable

Separate creating the app from starting it:

```js
// app.js
export const app = express();
app.use(express.json());
app.use("/notes", notesRouter);

// server.js
import { app } from "./app.js";
app.listen(config.PORT);
```

Tests import `app` directly.

## A first route test

```js
import request from "supertest";
import { app } from "../app.js";

test("creates a note", async () => {
  const res = await request(app)
    .post("/notes")
    .send({ title: "Milk" })
    .expect(201)
    .expect("Content-Type", /json/);

  expect(res.headers.location).toBe(`/notes/${res.body.id}`);
  expect(res.body).toMatchObject({ title: "Milk" });
});

test("rejects a missing title", async () => {
  const res = await request(app).post("/notes").send({}).expect(422);
  expect(res.body.error.field).toBe("title");
});
```

`.expect(...)` checks the status, a header (exact value or a regular expression), or the body. When an expectation fails, the message says what was expected and what arrived. The exercise has you implement these assertions and their messages.

## What to test

For each route:

- the **happy path**: correct status, headers and body,
- **validation**: each kind of bad input gets the right error,
- **authentication and authorisation**: no token gives `401`, someone else's resource gives `403` or `404`,
- **edge cases**: missing resources, duplicates, empty lists.

Permission rules deserve the most attention: a missing check is a security hole, and tests are how you know every route has one.

## Authenticated requests

```js
const token = await loginAs("ana");
await request(app).delete("/posts/1").set("Authorization", `Bearer ${token}`).expect(204);
```

For session-based apps, `request.agent(app)` keeps cookies between requests, so you can log in once and then make requests as that user.

## Keep tests independent

Each test should set up the data it needs and not depend on another test having run first. The next lesson deals with the database side of that.

## Mocking external services

Don't send real emails or charge real cards in tests. Inject those services (pass them into the app) or mock their modules, and assert they were called correctly.
