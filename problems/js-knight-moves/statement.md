A chess knight moves in an L: two squares in one direction and one square at right angles. On an `n × n` board, some squares are `blocked` (the knight can't land on them, but can jump over them). Return the fewest moves to get from `start` to `end` (both `[row, col]`), or `-1` if it's impossible or either square is blocked.

## Constraints

- `1 <= n <= 300`, `0 <= blocked.length <= 5000`; all squares are on the board.
