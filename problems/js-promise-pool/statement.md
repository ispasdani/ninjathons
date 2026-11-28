Downloading 100 files with `Promise.all` starts all 100 at once, which can overwhelm a server. A **pool** runs at most `limit` tasks at a time: it starts the first `limit`, and whenever one finishes, starts the next one in the list.

Task `i` takes `durations[i]` milliseconds. Everything starts at time 0. Return the time each task finishes, in task order.

When several tasks finish at the same moment, they're handled in task order, and each one immediately starts the next task in the list.

## Constraints

- `1 <= durations.length <= 10^4`, `1 <= durations[i] <= 10^6`, `1 <= limit <= 100`
