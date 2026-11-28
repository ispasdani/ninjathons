A payments form accepts amounts typed by people. Write `parseAmount(text)` that returns the amount in **cents** or **throws** a custom `ParseError` with a reason, and then a function that parses a list, catching only `ParseError`s.

Ignoring spaces at either end, an amount is: an optional `-`, a whole-number part, and optionally `.` followed by digits. The whole-number part is either plain digits (`1234`) or groups of three separated by commas with 1 to 3 digits first (`1,234,567`). Check in this order and throw the first reason that applies:

| Problem | Reason |
|---|---|
| nothing left after trimming | `empty` |
| not in the format above | `not a number` |
| more than 2 decimal digits | `too many decimals` |
| starts with `-` | `negative` |
| more than 1,000,000.00 | `too large` |

Return one entry per input: the cents as a string, or `error: REASON`; then a final entry `total: N`, the sum of the valid amounts in cents.

## Constraints

- Up to 2000 inputs, each up to 30 characters.
