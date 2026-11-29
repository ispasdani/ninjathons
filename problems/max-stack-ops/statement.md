Simulate a max stack. Operation codes with companion `vals` for pushes:

- `0` — push `vals[i]`
- `1` — pop — append removed top to output
- `2` — top — append current top
- `3` — peekMax — append current maximum without removing
- `4` — popMax — remove the **topmost** stack entry equal to the current maximum and append it

Return outputs in operation order.

## Constraints

- Stack non-empty for operations that read or remove
- `vals` length equals push count
