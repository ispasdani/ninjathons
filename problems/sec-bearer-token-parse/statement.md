Extract a bearer token from an `Authorization` header value.

Only accept headers that begin with the exact prefix `Bearer ` (case-sensitive). Return everything after that prefix. Otherwise return an empty string.

## Constraints

- `0 <= header.length <= 500`
