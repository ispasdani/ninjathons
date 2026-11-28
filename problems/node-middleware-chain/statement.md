An Express app is a list of middleware functions run in order. Each one either calls `next()`, calls `next(err)`, throws, sends a response, or (a bug) does none of these. Trace requests through the stack.

Each entry of `stack` is `TYPE NAME [MOUNT]`. A middleware with a mount path only runs for request paths equal to it or under it (`/admin` runs for `/admin` and `/admin/x`, not `/administrator`); without one it runs for every path.

| Type | Behaviour |
|---|---|
| `pass` | calls `next()` |
| `send` | sends the response; nothing after it runs |
| `fail` | calls `next(err)` |
| `throw` | throws (Express turns it into `next(err)`) |
| `hang` | never responds or calls `next`: the request hangs |
| `catch` | an error handler `(err, req, res, next)`: skipped when there's no error; when there is, it runs and sends the response |

When there's an error, ordinary middleware is skipped until an error handler. For each request path, output the names that ran, joined by ` > `, then ` | ` and the outcome: `sent by NAME`, `hangs`, `500 default error handler` (an error nobody handled) or `404 default handler` (the end of the stack with no response). If nothing ran, output just the outcome.
