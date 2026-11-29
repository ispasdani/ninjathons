**Load shedding** by inflight cap.

- `0` — try admit: append `true` and increment inflight if `inflight < maxInflight`, else `false`.
- `1` — complete one inflight request (`inflight = max(0, inflight-1)`).

Return admit results only (`0`).

## Constraints

- `1 <= maxInflight <= 10^4`
- `1 <= ops.length <= 10^4`
