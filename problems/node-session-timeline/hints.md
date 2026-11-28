## Hint

Keep a map of session id → session on the server, and the browser's current cookie separately.

## Hint

A new session id on login prevents session fixation; deleting the server-side session on logout means an old cookie, replayed, gets nothing.
