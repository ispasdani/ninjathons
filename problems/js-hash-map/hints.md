## Hint

Each bucket can be an array of `[key, value]` pairs (or a linked list from the last project). Two keys landing in the same bucket is a **collision**, and the bucket's list is what handles it.

## Hint

Overwriting an existing key doesn't change the number of entries, so it never triggers growth.
