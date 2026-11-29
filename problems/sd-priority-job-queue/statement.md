**Priority job queue**:

- `0` — push job with next `priority` and `jobId`.
- `1` — pop highest priority job id (`-1` if empty); ties → **smaller jobId**.

Return pop outputs.

## Constraints

- `1 <= ops.length <= 10^4`
