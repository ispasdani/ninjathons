## Hint

CORS is enforced by the **browser**, not the server: the server only states its policy in headers. That's why `curl` ignores it, and why CORS isn't an authentication mechanism.

## Hint

`Vary: Origin` tells caches that the response differs by origin, so one site's allowed response isn't served to another.
