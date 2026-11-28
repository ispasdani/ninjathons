In React, the state you read inside an event handler is a **snapshot** from the render that created the handler. State setters don't change it immediately: they queue updates, which React applies in order before the next render.

A counter starts at `start`. Each entry of `clicks` is one click's handler: a list of calls separated by `;`:

- `set N`: `setCount(count + N)`, which uses the snapshot.
- `setTo N`: `setCount(N)`.
- `update N`: `setCount(c => c + N)`, an updater function that receives the latest queued value.
- `double`: `setCount(c => c * 2)`.

After each click React processes the queue and re-renders. Return the count after each click.

## Constraints

- Up to 1000 clicks with up to 10 calls each; all values stay within ±10^12.
