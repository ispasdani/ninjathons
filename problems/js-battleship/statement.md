Build the core of a Battleship game: a `Ship` (length, hits, sunk or not) and a `Gameboard` that places ships and receives attacks.

The board is `size × size`, rows and columns numbered from 0. First place each ship in `ships`, given as `NAME LENGTH ROW COL DIR` where `DIR` is `h` (it extends to the right from `(ROW, COL)`) or `v` (downwards). Output `placed NAME`, or `cannot place NAME` if any of its squares is off the board or already taken (and then it isn't placed).

Then for each attack `ROW COL` output:

- `invalid` if it's off the board,
- `already` if that square was attacked before,
- `miss`, `hit`, or `sunk NAME` when the hit sinks that ship,
- `sunk NAME, all sunk` when it sinks the last ship afloat,
- `game over` for any attack after all ships are sunk.

## Constraints

- `1 <= size <= 20`, up to 10 ships and 500 attacks.
