Express tries routes **in the order they were registered** and uses the first that matches (unlike React Router's ranking). Model it.

Each route is `METHOD PATH NAME`, with `METHOD` an HTTP method or `ALL`. Path segments are static (matched case-insensitively), `:param` (one segment), `:param?` (an optional segment) or `*` (the rest of the path, captured as param `0`). A trailing slash on the request is allowed.

For each request `METHOD URL` (drop the query string), find the first route whose path matches and whose method matches (`ALL` matches any method, and `GET` routes also answer `HEAD`). Output `NAME PARAMS` with the URL-decoded params as JSON (a missing optional param is left out), or `404 Cannot METHOD PATH`.

## Constraints

- Up to 30 routes and 300 requests.
