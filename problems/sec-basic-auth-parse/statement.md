Teaching stub: parse a simplified `Authorization` header **without Base64**.

Valid format: `Basic user:pass` where `user` and `pass` are plain text and the first colon separates them.

Return `[user, pass]` on success. If the header does not start with `Basic ` or has no colon in the payload, return `["", ""]`.

## Constraints

- `0 <= header.length <= 500`
