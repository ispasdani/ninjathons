## Hint

Keep three things: the list of calls, the default return value and a queue of once-values.

## Hint

`mockClear` vs `mockReset` is a classic source of confusing tests: clearing between tests keeps an implementation you set up, resetting removes it.
