`Array.prototype.shift` is O(n): it moves every remaining element. Build a **queue** whose operations are O(1) on average using only two stacks (arrays used with `push` and `pop` only).

Run `ops`:

- `enqueue X`: add X at the back. No output.
- `dequeue`: remove the front element and output it, or `"empty"`.
- `peek`: output the front element without removing it, or `"empty"`.
- `size`: output the number of elements.

## Constraints

- Up to 2 × 10^5 operations; values between −10^9 and 10^9.
