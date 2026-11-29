**Delayed task queue**:

- `0` — schedule `ids[i]` to be ready at `readyAt[i]`.
- `1` — at time `now[i]`, pop the ready task with smallest `(readyAt, id)` among those with `readyAt <= now`, or `-1`.

Return pop outputs.

## Constraints

- `1 <= ops.length <= 10^4`
