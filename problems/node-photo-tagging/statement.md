Build the server side of a "find the characters" photo game. The server keeps the answers, so players can't cheat by reading the page's code.

`characters` are `NAME X1 Y1 X2 Y2`: each character's box as **fractions** of the image (0 to 1), so clicks work at any display size. Events are `TIME COMMAND GAME …` (`TIME` in seconds):

- `start`: a new game with that id starts its timer: `GAME started`.
- `guess NAME PX PY W H`: the player clicked at pixel `(PX, PY)` on the image shown at `W × H` pixels and named `NAME`. Unknown game: `404 no such game`; finished game: `409 game over`; unknown character: `400 unknown character`. The click is a hit if `PX/W` and `PY/H` fall inside the box (edges included): otherwise `miss`; a character found before: `already found NAME`; otherwise `found NAME (F/T)`, or, for the last one, `found NAME, all found in Ss` (seconds since start, measured by the **server**).
- `name GAME TEXT…`: a finished game's player enters a name (trimmed, at most 12 characters; `anonymous` if empty) for the leaderboard: `409 not finished` or `409 already named` (an unknown game is `404 no such game`). Otherwise output `leaderboard: ` + the top 3 by time (earlier entries first on ties) as `1. NAME Ss`, joined with `, `.
