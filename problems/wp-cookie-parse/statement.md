Parse a `Cookie` header: split on `;`, trim parts, split each on the first `=`, skip empty keys. Return sorted `"name=value"` strings.

## Constraints

- `0 <= header.length <= 10^4`
