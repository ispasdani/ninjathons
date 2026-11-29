## Hint

For each bit position, count how many subsets have that bit set in their XOR.

## Hint

Each element either appears or not; bit `b` of the total depends on parity of subset counts — brute force over `2^n` is fine for `n <= 12`.
