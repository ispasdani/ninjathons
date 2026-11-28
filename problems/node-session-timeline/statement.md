With server-side sessions, the browser holds only a random **session id** in a cookie; the data (who's logged in) stays on the server. Model one browser's session over time.

Each event is `TIME COMMAND [ARG]` (`TIME` never decreases). Before handling any event, if the browser's cookie points to a session whose expiry time is **at or before** `TIME`, that session is deleted from the server.

| Command | Effect | Output |
|---|---|---|
| `login NAME` | deletes any current session, then creates a **new** one with a new id (`s1`, `s2`, …) expiring at `TIME + maxAge`, and sets the cookie to it | `logged in as NAME (new session ID)` |
| `logout` | deletes the session on the server and clears the cookie | `logged out` |
| `request` | if `rolling`, the expiry moves to `TIME + maxAge` | `NAME (expires T)`, or `anonymous` without a valid session |
| `clearCookies` | the browser forgets the cookie (the server session stays) | `cookies cleared` |
| `restore ID` | the browser's cookie is set to `ID` (like an attacker replaying an old cookie) | `cookie set to ID` |
