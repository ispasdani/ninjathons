## Hint

Group the orders by `user_id` first; then each user's matches are a lookup, not a scan.

## Hint

A left join keeps every row of the left table; the right side is NULL where nothing matched. Writing out a small example by hand for each kind is the best way to remember them.
