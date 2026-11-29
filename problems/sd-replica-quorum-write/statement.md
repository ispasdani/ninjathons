A replicated write is considered committed when at least **W** replicas acknowledge it.

Given replica count `n`, acknowledgment vector `ack` (`1` = acked), and write quorum `w`, return whether `sum(ack) >= w`.

## Constraints

- `1 <= n <= 100`, `ack.length == n`, `ack[i]` in `{0,1}`, `1 <= w <= n`
