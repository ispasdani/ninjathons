Two resistors `r1` and `r2` (ohms, non-negative, not both zero) form a divider from input `vinMilli` millivolts. Return the tap voltage in **millivolts**:

`floor(vinMilli * r2 / (r1 + r2))`.

## Constraints

- `0 <= vinMilli <= 10^9`
- `0 <= r1, r2 <= 10^6`, `r1 + r2 >= 1`
