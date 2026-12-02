Parse a query string **without** a leading `?`.

Split on `&`, then split each pair on the **first** `=`. Skip pairs with an empty key. Return the pairs as `"key=value"` strings sorted lexicographically.

## Constraints

- `0 <= qs.length <= 10^4`
