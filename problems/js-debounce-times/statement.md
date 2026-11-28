A **debounced** function waits until calls stop for `wait` milliseconds, then runs once. Each new call restarts the wait. Search boxes debounce so they don't send a request on every keystroke.

`calls` holds the times (never decreasing) at which the debounced function is called. Return the times at which the real function runs.

A run is due `wait` ms after the latest call. If another call comes at exactly the due time, the run happens first (the timer fires before the new call is handled), and the new call starts a fresh wait.

This is exactly what a test with a **fake clock** checks: call, advance time, assert.

## Constraints

- `0 <= calls.length <= 10^5`, `0 <= calls[i] <= 10^9`, `1 <= wait <= 10^6`
