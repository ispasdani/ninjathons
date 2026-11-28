Play a game of tic-tac-toe. Cells are numbered 0 to 8, left to right and top to bottom. `X` moves first and players alternate. Each entry of `moves` is the cell the player whose turn it is wants to take.

A move is **ignored** (and the same player stays on turn) if the cell is outside 0 to 8, already taken, or the game is already over.

Return `"X wins"`, `"O wins"`, `"draw"` or `"in progress"`, followed by the number of ignored moves in brackets: for example `"X wins (2 ignored)"`.

## Constraints

- `0 <= moves.length <= 50`, `-5 <= moves[i] <= 15`
