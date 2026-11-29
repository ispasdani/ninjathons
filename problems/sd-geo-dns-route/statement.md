Pick the edge region with lowest observed latency. `userRegions[i]` is an available region name with latency `latency[i]`. Parameter `userRegion` is the client home region (metadata only). Tie-break equal latencies by lexicographically smallest region name.

## Constraints

- `1 <= userRegions.length <= 20`
- `latency.length == userRegions.length`
