Build the rules of an exclusive clubhouse message board. Everyone can read the messages, but only **members** see who wrote them. `users` lists `NAME:ROLE` with role `visitor`, `member` or `admin`. One browser performs `events`:

| Event | Effect / output |
|---|---|
| `login NAME` | `hi NAME`, or `no such user` |
| `logout` | `bye` |
| `join PASSCODE` | signed out: `401 log in first`; wrong passcode (it's `open-sesame`): `403 wrong passcode`; otherwise a visitor becomes a member (others keep their role): `welcome to the club` |
| `post TEXT…` | signed out: `401 log in first`; otherwise `posted #ID` (ids from 1) |
| `delete ID` | signed out: `401 log in first`; not an admin: `403 admins only`; unknown or already deleted: `404 no such message`; otherwise `deleted #ID` |
| `view` | the messages that aren't deleted, oldest first, joined with ` | `, or `no messages`. Members and admins see `AUTHOR: TEXT`; everyone else sees `Anonymous: TEXT`. Admins also see ` [#ID]` after each. |
