Build the request handling of a mini message board, kept in memory. Each request is `TIME METHOD PATH [BODY]` (`TIME` in seconds, never decreasing):

- `POST /new NAME|TEXT`: trims both; the name must be 1 to 20 characters (`400 name must be 1 to 20 characters`), the text 1 to 200 (`400 message must be 1 to 200 characters`, checked after the name). Otherwise store the message with the next id (1, 2, …) and respond `302 /` (redirect back to the board: the Post/Redirect/Get pattern).
- `GET /`: `200 ` followed by the 5 newest messages, newest first, as `NAME: TEXT (AGO)` joined with ` | `, or `200 no messages yet`. `AGO` is `just now` (under 60 s), `N min ago` (under an hour), `N h ago` (under a day) or `N d ago`, each rounded down.
- `GET /messages/ID`: `200 #ID NAME: TEXT` or `404 no such message`.
- Anything else: `404 not found`.
