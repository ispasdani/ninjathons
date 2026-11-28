The course's capstone: the core of a small social network. Following needs the other person's approval. Each event is `TIME USER COMMAND [ARG…]`:

| Command | Effect | Output |
|---|---|---|
| `request OTHER` | ask to follow | `requested`; or `error: cannot follow yourself`, `error: already following`, `error: already requested` |
| `accept OTHER` / `decline OTHER` | answer OTHER's pending request to follow USER | `OTHER now follows USER` / `declined`; or `error: no request from OTHER` |
| `unfollow OTHER` | | `unfollowed` or `error: not following` |
| `post TEXT…` | | `posted #ID` (ids from 1) |
| `like ID` | toggles USER's like on a post they can see (their own, or by someone they follow) | `ID has N likes`, or `error: no such post` |
| `feed` | up to 5 posts by USER or people USER follows, newest first (by time, then by id) | each as `#ID AUTHOR: TEXT (N)`, with `, liked` after the count if USER liked it, joined with ` | `; or `nothing yet` |
| `suggest` | people followed by the people USER follows, excluding USER and people already followed | up to 3 as `NAME (K)` by most mutual connections `K`, then by name; or `no suggestions` |
