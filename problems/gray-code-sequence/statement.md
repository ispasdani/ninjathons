An `n`-bit gray code sequence is a sequence of `2^n` integers where:

- Every integer is in the inclusive range `[0, 2^n - 1]`,
- The first integer is `0`,
- Each integer appears exactly once,
- Adjacent integers differ in exactly one bit, and the first and last integers differ in exactly one bit.

Given an integer `n`, return any valid gray code sequence of length `2^n`.

## Constraints

- `0 <= n <= 10`
