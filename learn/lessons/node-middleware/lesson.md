Almost everything in Express is **middleware**: a function that receives the request and response, does something, and either ends the response or passes control on with `next()`.

```js
function logger(req, res, next) {
  console.log(`${req.method} ${req.path}`);
  next(); // hand over to the next middleware or route
}

app.use(logger);
```

## The pipeline

An Express app is an ordered list of middleware and routes. Each request goes down the list:

- a middleware that calls `next()` passes the request on;
- one that sends a response ends the journey (later middleware doesn't run);
- one that does **neither** leaves the request hanging until the client times out, a common bug.

Order is everything: middleware only affects what's **after** it. Body parsing must come before the routes that read `req.body`; an authentication check must come before the routes it protects.

```js
app.use(express.static("public"));       // serve files; ends the request if one matches
app.use(express.urlencoded({ extended: true }));
app.use(sessionMiddleware);
app.use("/admin", requireAdmin);         // only for paths under /admin
app.use("/books", booksRouter);
app.use(notFoundHandler);                // nothing matched
app.use(errorHandler);                   // last: handles errors from everything above
```

`app.use("/admin", fn)` mounts middleware on a path: it runs for `/admin` and anything under it (`/admin/users`), but not for `/administrator`.

## Errors

Calling `next(err)`, or throwing (in Express 5, also rejecting a promise), switches Express into **error mode**: it skips ordinary middleware and routes, and looks for **error-handling middleware**, recognised by its **four** parameters:

```js
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status ?? 500).render("error", { message: "Something went wrong." });
});
```

If none handles it, Express's default handler sends a 500. In production, never send the error's stack trace to the client: log it, and show a friendly page. The exercise has you trace requests through a stack that mixes all these cases.

## Writing your own

Good candidates for middleware are things that apply to many routes:

- attaching the current user to `req.user`,
- requiring authentication or a role,
- setting `res.locals` for all views,
- rate limiting, request ids, timing.

```js
export function requireAuth(req, res, next) {
  if (!req.user) return res.redirect("/login");
  next();
}
```

## Third-party middleware

`helmet` (security headers), `cors`, `compression`, `morgan` (request logging), `express-rate-limit`, `multer` (file uploads). Each is one `app.use` line, which is what makes the pattern so popular.
