Process a batch of meeting requests. For each pair `(starts[i], ends[i])`, try to book the half-open interval `[starts[i], ends[i])` on a single calendar. Append `true` if the booking succeeds without overlapping any previous successful booking, else `false`. Overlapping endpoints touch but do not overlap (e.g. `[10, 20)` and `[20, 30)` may both book).

## Constraints

- `0 <= starts[i] < ends[i] <= 10^9`
- Intervals are half-open: end is exclusive.
