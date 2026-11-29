## Hint

Work with absolute values and track the sign separately; double the divisor with bit shifts until it exceeds the remainder.

## Hint

Subtract the largest shifted divisor you can at each step, accumulating the quotient with `1 << k`.
