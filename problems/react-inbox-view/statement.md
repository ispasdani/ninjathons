An inbox component shows different things depending on its state. Return the lines it renders, top to bottom.

`stateJson` has `unread` (a number), `loading`, `error` (a message or `null`), `filter` (a string, possibly empty), `messages` (each `{"from", "subject", "read", "starred"}`) and `hasMore`.

1. A heading: `Inbox`, followed by ` (N)` when `unread` is **greater than 0**. (In JSX, `{unread && <Badge />}` would render a stray `0`; don't make that mistake here.)
2. Then the first of these that applies, and nothing after it:
   - `loading`: the line `Loading…`.
   - `error`: `Error: MESSAGE` then `[Retry]`.
   - no messages: `No messages match "FILTER"` if `filter` isn't empty, otherwise `Your inbox is empty`.
3. Otherwise one line per message: `• ` (bullet and space) for unread messages or two spaces for read ones, then `FROM: SUBJECT`, plus ` ★` if starred. Then `[Load more]` if `hasMore`.
