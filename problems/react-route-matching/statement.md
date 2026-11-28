A client-side router picks which page to show for a URL. Implement its matching with ranking, as React Router does.

Each route pattern is made of segments separated by `/`: **static** (`products`), **dynamic** (`:id`) or a final **splat** (`*`). A URL matches a pattern if they have the same number of segments and every static segment is equal; dynamic segments match any one segment and capture it; a splat matches the rest of the URL (zero or more segments).

When several patterns match, the **most specific** wins: rank patterns without a splat above those with one; then by score (each static segment 10, each dynamic 3, a splat −2), higher first; then by number of segments, more first; then by the order in `routes`.

For each URL (ignore anything from `?` or `#` on, and URL-decode each segment), output `PATTERN PARAMS` where `PARAMS` is the captured values as JSON (the splat's capture is called `*` and is the remaining segments joined with `/`), or `no match`.

## Constraints

- Up to 50 routes and 500 URLs.
