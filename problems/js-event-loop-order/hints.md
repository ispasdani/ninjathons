## Hint

Keep three things: the log, a queue of microtasks, and a list of timers with their due times and creation order.

## Hint

A microtask that queues another microtask still runs before any timer, which is why an endless chain of promises can freeze a page.
