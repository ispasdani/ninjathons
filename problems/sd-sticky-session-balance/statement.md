Hash each session id to a backend index: `sum(char codes) % nServers`. The same `sessionIds[i]` always maps to the same server.

## Constraints

- `1 <= nServers <= 100`
- `0 <= sessionIds.length <= 200`
