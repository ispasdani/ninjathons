Build the state logic of a Kanban board with work-in-progress (WIP) limits.

`columns` lists the columns in order, each `NAME` or `NAME:LIMIT` (the most cards it may hold). Card ids are unique across the board. Ops:

| Op | Effect | Errors (nothing changes) |
|---|---|---|
| `add CARD COLUMN` | add at the bottom | `error: no column COLUMN`, `error: CARD exists`, `error: COLUMN is full` (checked in that order) |
| `move CARD COLUMN [POS]` | move to that column at index `POS` (clamped to 0…length; default: the bottom). Moving within the same column is always allowed | `error: no card CARD`, `error: no column COLUMN`, `error: COLUMN is full` |
| `delete CARD` | remove it | `error: no card CARD` |
| `show` | output each column as `NAME: CARDS` (or `-`), adding `(N/LIMIT)` after limited names, joined with ` | ` | |

When moving within one column, take the card out first, then insert it at `POS` in the shortened list.
