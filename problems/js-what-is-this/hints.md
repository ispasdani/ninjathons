## Hint

Check the special cases first, in order: `new`, the `(0, …)` detach, then `bind` (the first one wins), then `call`/`apply`, then the plain method or function call.

## Hint

For a plain call, everything before the last `.` in the callee is the receiver.
