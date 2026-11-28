Your React app runs on `https://app.example.com`; your API on `https://api.example.com`. When the React app calls the API, the browser blocks the response, with an error about CORS. Here's why, and how to fix it properly.

## The same-origin policy

An **origin** is scheme + host + port: `https://app.example.com:443`. Browsers stop a page from reading responses from **other** origins by default. Without that rule, any website you visit could quietly call your bank's API with your cookies and read the results.

## CORS: the server opts in

**Cross-Origin Resource Sharing** lets a server say which other origins may read its responses, with headers:

```text
Access-Control-Allow-Origin: https://app.example.com
Vary: Origin
```

The browser compares the page's origin with this header and hands over the response only if it's allowed. **The server's headers are a policy; the browser enforces it.** Tools like `curl` ignore CORS entirely, so CORS is not a way to protect an API from anyone; authentication does that.

## Preflight requests

For anything beyond simple requests (methods other than GET/HEAD/POST, a JSON `Content-Type`, custom headers like `Authorization`), the browser first sends an `OPTIONS` **preflight**:

```text
OPTIONS /notes/7
Origin: https://app.example.com
Access-Control-Request-Method: DELETE
Access-Control-Request-Headers: authorization
```

The server answers with what it allows:

```text
204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET,POST,DELETE
Access-Control-Allow-Headers: authorization
```

Only if the preflight passes does the browser send the real request.

## Credentials

To send cookies cross-origin, both sides must opt in: the client with `fetch(url, { credentials: "include" })`, the server with `Access-Control-Allow-Credentials: true`. Then `Access-Control-Allow-Origin` **can't be `*`**: it must name the origin. That's a deliberate safety rule.

## Configuring it in Express

```js
import cors from "cors";

app.use(cors({
  origin: ["https://app.example.com", "http://localhost:5173"],
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));
```

The exercise has you produce the decisions this middleware makes.

## Common mistakes

- **Reflecting any origin with credentials** (`origin: true` and `credentials: true` on an API that uses cookies) lets every website make authenticated requests as your users. Use an explicit list.
- **Forgetting `Vary: Origin`** when the header changes per origin, so a cache serves one site's response to another.
- **Debugging on the client**: a CORS error is fixed in the server's configuration, never in React code.
- **Avoiding CORS altogether**: serving the front end and API from the same origin (a reverse proxy, or Vite's dev proxy) is often the simplest fix.
