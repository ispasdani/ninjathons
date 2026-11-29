Simulate a snapshot-capable array starting at length `length`, initially all zeros. Process encoded operations:

- `0` — `set(index[i], value[i])` on the live array.
- `1` — `snap()` — save the current array and append the new snapshot id to the output (ids start at `0`).
- `2` — `get(index[i], value[i])` — append the value stored at `index[i]` in snapshot `value[i]` (the second operand is the snapshot id).

Return every value produced by `snap()` and `get()`, in order.

## Constraints

- `1 <= length <= 50000`
- `0 <= index[i] < length`
- Snapshot ids used in `get` refer to snapshots already taken.
