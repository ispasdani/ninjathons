## Hint

Sort the responses by arrival time, and for each one find the latest request sent at or before that moment.

## Hint

In React, the effect's cleanup runs when the query changes, setting `ignore = true` for the old request; that's exactly "only the latest request may update the state".
