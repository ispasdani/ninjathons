Bounded connection pool with ids `0 .. size-1`, all free initially.

- `ops[i] == 0` — checkout: append lowest available connection id, or `-1` if exhausted
- `ops[i] == 1` — checkin connection `ids[j]` (advance `j` each checkin); ignore duplicate checkins

## Constraints

- `1 <= size <= 30`
