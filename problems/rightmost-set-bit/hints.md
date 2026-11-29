## Hint

`n & (n - 1)` clears the lowest set bit; the opposite idea isolates it.

## Hint

Two's complement makes `-n` flip trailing bits—`n & -n` leaves only the lowest `1`.
