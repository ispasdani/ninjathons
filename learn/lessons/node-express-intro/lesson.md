**Express** is the most widely used web framework for Node. It's small: it adds routing, middleware, and helpers for requests and responses on top of Node's `http` module, and leaves everything else to you.

```bash
npm init -y
npm install express
```

```js
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express");
});

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
```

Run it with `node --watch app.js` so it restarts when you save.

## The request object

| Property | Example |
|---|---|
| `req.method` | `"GET"` |
| `req.path` | `"/products/42"` |
| `req.params` | `{ id: "42" }` (from route parameters) |
| `req.query` | `{ sort: "price" }` (from the query string) |
| `req.body` | form or JSON data, once body-parsing middleware is set up |
| `req.get("User-Agent")` | a request header |

## The response object

```js
res.status(201).json({ id: 7 });       // status and a JSON body
res.send("<h1>Hi</h1>");               // HTML or text
res.redirect("/login");                // 302 redirect
res.sendFile(path.join(root, "a.pdf"));
res.set("Cache-Control", "no-store");  // a header
res.sendStatus(204);                   // status with no body
```

Every request must get **exactly one** response. Forgetting to respond leaves the browser waiting until it times out; responding twice throws "Cannot set headers after they are sent".

## What's actually sent

Underneath, a response is plain text over a network connection:

```text
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 11

<p>Olá</p>
```

A status line, headers (names are case-insensitive), a blank line, then the body. `Content-Length` counts **bytes**, not characters: `á` is two bytes in UTF-8, an emoji four. Express computes it for you; the exercise has you build a response by hand to see every part. Use your browser's Network tab, or `curl -i http://localhost:3000`, to see real ones.

## Status codes you'll use

`200 OK`, `201 Created`, `204 No Content`, `301`/`302` redirects, `304 Not Modified`, `400 Bad Request`, `401 Unauthorized` (not signed in), `403 Forbidden` (signed in, not allowed), `404 Not Found`, `409 Conflict`, `422 Unprocessable Content` (invalid data), `500 Internal Server Error`.

## Express versions

Express 5 is the current major version. Its biggest change for everyday code: errors thrown in `async` route handlers are passed to your error handler automatically, so you no longer need to wrap every handler in `try…catch`.
