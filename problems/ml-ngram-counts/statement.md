Form each n-gram as tokens `i..i+n-1` joined with a single space. Return strings `"ngram:count"` sorted **lexicographically by n-gram** (not by count).

Empty list when `n <= 0` or `len(tokens) < n`.

## Constraints

- `0 <= n <= len(tokens)`
