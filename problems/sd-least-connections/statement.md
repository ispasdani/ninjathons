Simulate a **least-connections** load balancer over `nServers` backends (all start at 0 active connections).

`ops` is a stream of operations; `server` supplies ids for releases:

- `0` — assign: pick the server with fewest active connections (tie → smallest id). Append chosen id.
- `1` — release one connection on the next `server` entry.

Return outputs from assign (`0`) only.

## Constraints

- `1 <= nServers <= 100`
- `1 <= ops.length <= 10^4`
