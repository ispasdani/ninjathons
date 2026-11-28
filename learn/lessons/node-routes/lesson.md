A **route** pairs an HTTP method and a path with a handler.

```js
app.get("/", showHome);
app.get("/books", listBooks);
app.get("/books/:id", showBook);
app.post("/books", createBook);
app.put("/books/:id", updateBook);
app.delete("/books/:id", deleteBook);
app.all("/health", (req, res) => res.send("ok")); // any method
```

## Route parameters

`:id` matches one path segment and appears in `req.params`:

```js
app.get("/users/:userId/books/:bookId", (req, res) => {
  const { userId, bookId } = req.params; // always strings
});
```

- `:slug?` (written `{/:slug}` in Express 5) makes a segment optional.
- A wildcard (`/files/*` in Express 4, `/files/*path` in Express 5) captures the rest of the path, slashes included.
- Matching is case-insensitive and ignores a trailing slash by default.
- A `GET` route also answers `HEAD` requests.

## Order matters

Express checks routes **in the order you registered them** and uses the **first** that matches. Unlike React Router, it doesn't rank them by specificity. So this is a bug:

```js
app.get("/books/:id", showBook);
app.get("/books/new", newBookForm); // never reached: "new" matches :id first
```

Register the specific route first. If nothing matches, Express sends its default `404 Cannot GET /path`. The exercise has you implement this matching.

## Routers

As an app grows, group related routes in a **router** in its own file:

```js
// routes/books.js
import { Router } from "express";
const books = Router();

books.get("/", listBooks);
books.get("/:id", showBook);
books.post("/", createBook);

export default books;

// app.js
app.use("/books", books);
```

Inside the router, paths are relative to where it's mounted: `/` means `/books`, `/:id` means `/books/:id`. Routers can have their own middleware, such as requiring a signed-in user for every route in `/admin`.

## Designing URLs

Good URLs are predictable and describe resources: `/books/42/reviews` rather than `/getReviews?bookId=42`. Use nouns for paths and let the HTTP method say what's happening. You'll take this further in the REST lesson.
