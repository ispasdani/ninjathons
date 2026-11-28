An API serves a React app on another origin, so it must send **CORS** headers. Decide what the server answers.

Configuration: `allowedOrigins` (exact origins, or `*`), `allowedMethods`, `allowedHeaders` (compared case-insensitively) and whether `credentials` (cookies) are allowed. Each request is `KIND ORIGIN [METHOD HEADERS]`, where `KIND` is `simple` or `preflight` (an `OPTIONS` request asking permission for `METHOD` with the comma-separated request `HEADERS`, or `-` for none).

- An origin that isn't allowed: `no CORS headers (blocked)`. The browser then blocks the response from the page.
- The allow-origin value is `*` when `allowedOrigins` contains `*` and credentials are off; otherwise the request's own origin (browsers reject `*` together with credentials).
- A **simple** request: `Access-Control-Allow-Origin: VALUE`, then `, Access-Control-Allow-Credentials: true` if credentials are on, then `, Vary: Origin` unless the value is `*`.
- A **preflight**: `preflight fails: method M not allowed` if the method isn't allowed, else `preflight fails: header H not allowed` for the first header (lowercased) not allowed. Otherwise `204 Access-Control-Allow-Origin: VALUE`, the credentials header if on, `, Access-Control-Allow-Methods: ` + the allowed methods joined by `,`, `, Access-Control-Allow-Headers: ` + the requested headers (lowercased, joined by `,`) if any were requested, then `, Vary: Origin` unless the value is `*`.
