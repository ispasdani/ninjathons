## Hint

Keep the times of accepted requests in an array; before deciding, drop the ones at or before `t - windowMs` from the front.

## Hint

Only accepted requests go into the history, so a burst of rejected ones can't lock a client out for longer.
