Simulate a stack that supports minimum queries. You are given an operation stream `ops` and companion values `vals`.

Operation codes:

- `0` — push `vals[i]` (consume the next unused `vals` entry)
- `1` — pop (no output)
- `2` — top — append the current top to the output
- `3` — getMin — append the current minimum to the output

Return an array of outputs produced by operations `2` and `3` in order. Operations that request `top` or `getMin` always occur when the stack is non-empty.

## Constraints

- `1 <= ops.length <= 10^4`
- `0 <= ops[i] <= 3`
- `vals` contains exactly as many entries as push operations (`0`) in `ops`
