Simulate a browser history. Arrays `ops` and `args` have the same length.

- `ops[0]` is always `"home"`; `args[0]` is the starting homepage URL.
- Subsequent operations (from index `1`):
  - `"visit"` — navigate to `args[i]` (clears forward history)
  - `"back"` — go back `int(args[i])` steps (or fewer if not available)
  - `"forward"` — go forward `int(args[i])` steps (or fewer if not available)

After **every** operation (including the initial home), append the current URL to the output.

## Constraints

- `2 <= ops.length <= 10^4`
- URLs are non-empty strings
- `back` / `forward` step counts parse as base-10 integers
