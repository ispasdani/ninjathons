## Hint

Count each bit modulo 3 across all numbers; bits with count `1 mod 3` belong to the single number.

## Hint

Track `ones` and `twos` state machines: `ones = (ones ^ x) & ~twos`, `twos = (twos ^ x) & ~ones`.
