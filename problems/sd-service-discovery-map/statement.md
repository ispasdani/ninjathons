In-memory service registry. Parallel `ops`, `names`, `addrs`:

- `0` — register `names[i]` → `addrs[i]`
- `1` — unregister `names[i]`
- `2` — resolve `names[i]`; append address or `""` if missing

## Constraints

- Arrays equal length; at most 500 operations
