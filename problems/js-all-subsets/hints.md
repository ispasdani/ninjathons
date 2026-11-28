## Hint

A helper `build(i, chosen)` handles item `i`: once `i` reaches the end, record `chosen`; otherwise call itself without the item, then with it.

## Hint

Push before the second call and pop after it, so one array can be reused for every branch.
