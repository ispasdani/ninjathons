Given HTTP response header names present on a reply, return the **missing** required security headers, sorted lexicographically.

Required set (exact names):

- `Content-Security-Policy`
- `X-Content-Type-Options`
- `X-Frame-Options`
- `Strict-Transport-Security`
- `Referrer-Policy`

## Constraints

- `0 <= present.length <= 20`
