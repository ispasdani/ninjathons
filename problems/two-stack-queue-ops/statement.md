Simulate a queue using two stacks. Given `ops` and `vals`:

- `0` — enqueue the next value from `vals`
- `1` — dequeue — append the dequeued value to the output

Return outputs from dequeue operations in order. Every dequeue occurs when the queue is non-empty.

## Constraints

- `1 <= ops.length <= 10^4`
- `vals` length equals the number of enqueue operations in `ops`
