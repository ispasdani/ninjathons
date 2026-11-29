Read quorum among replicas returns a single value when replicas agree.

Scan `values` alongside `valid`. Collect the first **R** values where `valid[i]` is true. If fewer than `r` valid reads exist, return `-1`. Otherwise return the value that appears most often among those `r` reads; if two values tie for the highest count, return `-1`.

## Constraints

- `1 <= values.length <= 200`
- `valid.length == values.length`
- `1 <= r <= values.length`
