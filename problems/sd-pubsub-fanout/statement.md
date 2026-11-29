In-memory **pub/sub** broker.

Per op index `i` on `topic[i]`:

- `0` — subscribe `subId` (next entry).
- `1` — unsubscribe `subId`.
- `2` — publish (`payload[i]` ignored); append count of current subscribers on that topic.

Return publish counts only.

## Constraints

- `1 <= ops.length <= 10^4`
