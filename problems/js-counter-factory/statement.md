Write a **factory function** `makeCounter(start, step)` that returns an object with four methods: `inc()` and `dec()` (change the value by `step` and return the new value), `reset()` (back to `start`, returning it) and `get()`. The value must be private: nothing outside the factory can change it except through these methods.

Then run `ops`:

- `create NAME START STEP` makes a counter (replacing any counter with that name). No output.
- `inc NAME`, `dec NAME`, `reset NAME`, `get NAME` call that method and output what it returns.

Return the outputs in order.

## Constraints

- Up to 5000 operations; `-1000 <= START <= 1000`, `1 <= STEP <= 100`.
