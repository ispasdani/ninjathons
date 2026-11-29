Simulate a pool of `nServers` backends (all healthy initially). Parallel arrays `ops` and `server`:

- `0` — mark `server[i]` unhealthy (out of band, no output)
- `1` — mark `server[i]` healthy
- `2` — pick the next **healthy** server in round-robin order; append its id, or `-1` if none are healthy

## Constraints

- `1 <= nServers <= 50`
- `ops.length == server.length`
