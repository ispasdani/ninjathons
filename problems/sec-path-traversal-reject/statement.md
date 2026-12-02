Return `true` when a relative file path is safe for sandboxed file APIs.

Reject when:
- any path segment is `..` (split on `/` and `\`)
- the path starts with `/` or `\`
- the path contains a null byte (`\u0000`)

Allow simple relative paths like `a/b.txt`.

## Constraints

- `0 <= path.length <= 500`
