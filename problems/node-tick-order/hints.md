## Hint

Model each queue as an array. The drain step is a loop: next-ticks first, then microtasks, re-checking next-ticks between microtasks.

## Hint

Inside an I/O callback, the check phase comes before the timers phase, so `setImmediate` beats `setTimeout(…, 0)`. In the main module, which runs first depends on timing, which is why the exercise starts inside I/O.
