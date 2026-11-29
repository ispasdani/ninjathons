## Hint

A snapshot must freeze state at the moment `snap()` runs; later `set` calls must not change older snapshots.

## Hint

Store each snapshot as a copy of the array (or an equivalent persistent structure) keyed by its id.
