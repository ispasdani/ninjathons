Return `true` when `host` must be blocked for SSRF protection (case-insensitive hostnames).

Block:
- `localhost`, `metadata.google.internal`, `::1`, `127.0.0.1`, `169.254.169.254`
- IPv4 `10.*`, `192.168.*`, and `172.16.*` through `172.31.*`

## Constraints

- `0 <= host.length <= 200`
