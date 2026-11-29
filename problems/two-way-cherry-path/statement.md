`grid` holds cherries (`>=0`) and thorns (`-1`). Two travelers start at `(0,0)` and must reach `(n-1,n-1)` simultaneously, each moving only down or right each step. Cells with `-1` are blocked. Each cherry may be picked once even if both visit it. Return the **maximum** cherries collectable; if impossible, return `0`.

## Constraints

- Square grid; `1 <= n <= 20` in tests.
