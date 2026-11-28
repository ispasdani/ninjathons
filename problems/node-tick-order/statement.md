Node's event loop has a few queues browsers don't. Predict the output of a program that runs **inside an I/O callback** (for example, the callback of `fs.readFile`), where the order is fully deterministic.

Statements:

- `log X`: prints `X`.
- `nextTick TASK`: `process.nextTick`; queues `TASK` on the **next-tick** queue.
- `promise TASK`: `Promise.resolve().then`; queues `TASK` on the **microtask** queue.
- `immediate TASK`: `setImmediate`; queues `TASK` for the **check** phase.
- `timeout TASK`: `setTimeout(…, 0)`; queues `TASK` for the next **timers** phase.

A `TASK` is one or more statements separated by ` ; `, and may itself contain `nextTick`, `promise` and so on, but never another ` ; `-separated list inside it.

Rules:

1. Run the program's statements.
2. **Drain**: run every next-tick task (including ones queued meanwhile), then every microtask (including ones queued meanwhile). A next-tick queued by a microtask waits until the microtask queue is empty. Repeat until both queues are empty.
3. Then loop: run all immediates queued **so far** (check phase), draining after each one; then all timeouts queued so far (timers phase), draining after each one. Immediates and timeouts queued during a phase wait for the next round.

Return everything printed.
