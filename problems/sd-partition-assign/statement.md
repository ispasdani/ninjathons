Assign partitions `0 .. nPartitions-1` to consumers in round-robin order after sorting `consumerIds` lexicographically. Return an array where index `p` is the owner consumer id of partition `p` (or `""` if there are no consumers).

## Constraints

- `0 <= nPartitions <= 200`
- `0 <= consumerIds.length <= 50`
