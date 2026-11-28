Tests pass a **mock function** as a callback prop (`onSubmit`, `onDelete`) and then check how the component called it. Implement the behaviour of a mock like `vi.fn()` or `jest.fn()`.

Run `ops` (arguments are words separated by spaces):

| Op | Effect | Output |
|---|---|---|
| `call ARGS…` | records a call | its return value: the next queued once-value if any, else the default (initially `undefined`) |
| `returnValue V` | sets the default return value | |
| `returnValueOnce V` | queues a value for the next call only | |
| `callCount` | | number of recorded calls |
| `lastCall` / `nthCall N` | | that call's arguments as `[a, b]` (1-based N), or `undefined` |
| `calledWith ARGS…` | | `true` if any recorded call had exactly these arguments |
| `clear` | forgets the calls, keeps return values | |
| `reset` | forgets the calls **and** the return values | |
