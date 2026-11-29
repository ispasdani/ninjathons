Each meeting is `[start, end]` on a timeline (inclusive). Merge overlapping meetings, then return the **longest gap** between consecutive busy blocks.

Return `0` if there are no intervals, only one merged block, or no positive gap.

## Constraints

- `0 <= intervals.length <= 10000`
