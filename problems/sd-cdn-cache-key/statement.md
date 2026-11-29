Build a normalized cache lookup key: concatenate `host` and `path`. If query parameters exist, append `?` then sorted `key=value` pairs joined by `&` (sort by key). `queryKeys[i]` pairs with `queryVals[i]`.

## Constraints

- `queryKeys.length == queryVals.length`
- Keys are non-empty strings
