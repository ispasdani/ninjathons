## Hint

Parse each statement with a regular expression, and turn the `WHERE` text into a function `row => boolean` that all three statements can share.

## Hint

Always run a `SELECT` with the same `WHERE` before an `UPDATE` or `DELETE` on real data. It shows exactly which rows you're about to change.
