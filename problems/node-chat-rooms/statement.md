Build the server-side state of a messaging app with rooms, direct messages and unread counts. Each event is `USER COMMAND TARGET [TEXT…]`:

| Command | Effect | Output |
|---|---|---|
| `join ROOM` | join (creating the room if needed); everything already in the room counts as read | `USER joined ROOM` |
| `leave ROOM` | leave | `USER left ROOM` or `error: not in ROOM` |
| `say ROOM TEXT` | post to a room you're in; your own messages count as read | `sent`, `error: not in ROOM` or `error: empty message` (blank text) |
| `dm OTHER TEXT` | a direct message; the two users share one conversation (created on first use, with both as members) | `sent`, `error: cannot message yourself` or `error: empty message` |
| `open ROOM` or `open @OTHER` | marks the conversation read | its last 3 messages as `FROM: TEXT` joined with ` | `, `no messages`, or `error: not in ROOM` / `error: not in @OTHER` |
| `inbox -` | | each of the user's conversations with unread messages, as `ROOM N` or `@OTHER N`, joined with `, `, or `all caught up` |

In `inbox`, order conversations by their internal key, where rooms are their names and a DM between `a` and `b` is `dm:a:b` (names sorted). A user who has never read a DM has every message in it unread.
