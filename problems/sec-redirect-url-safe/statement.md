Allow redirects only to safe targets.

Return `true` when:
- `url` is a **relative** path starting with `/` but **not** `//`, or
- `url` is `http://...` or `https://...` and the host (before `/`, `?`, or port) is listed in `allowedHosts`.

Reject everything else (including `javascript:` and scheme-relative `//evil`).

## Constraints

- `0 <= url.length <= 500`
- host names without schemes in `allowedHosts`
