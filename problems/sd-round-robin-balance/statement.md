Distribute incoming requests across `nServers` backends labeled `0` … `nServers - 1` using **round robin**.

You receive `arrivals`, one entry per request. Each `arrivals[i]` is an arrival timestamp (ignored for routing). Return the server id chosen for each request, in order.

## Constraints

- `1 <= nServers <= 10^4`
- `0 <= arrivals.length <= 10^4`
