Predict what a program logs, the way the JavaScript event loop runs it. The program is a list of statements run top to bottom:

- `log X`: logs `X` now.
- `micro TASK`: queues `TASK` as a **microtask** (like `Promise.resolve().then(…)` or `queueMicrotask`). `TASK` is itself one statement.
- `timeout X MS`: a timer (like `setTimeout`) that logs `X` after `MS` milliseconds.
- `timeout X MS TASKS`: a timer that, when it fires, runs `TASKS` instead: statements separated by ` ; `.

The rules:

1. Run the whole program first (it's the first task).
2. After every task, run **all** queued microtasks, including any queued while doing so, before anything else.
3. Then run the timer due soonest (earliest due time; ties in the order the timers were created), as a new task. Its due time is the time it was created plus `MS`, where a timer created while another timer runs is created at that timer's due time.

Return everything logged, in order.

## Constraints

- Up to 200 top-level statements; nesting is at most 4 levels deep; delays from 0 to 1000.
