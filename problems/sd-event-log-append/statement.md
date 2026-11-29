Append-only event log. Parallel `ops` and `payloads`:

- `0` — append `payloads[i]`; append its new offset (0-based)
- `1` — read offset `payloads[i]`; append stored value or `-1` if out of range

## Constraints

- `0 <= ops.length <= 500`
