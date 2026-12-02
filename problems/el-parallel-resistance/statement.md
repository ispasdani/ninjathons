Resistors in parallel have reciprocal conductances that add. Given `resistors` (ohms), return the **equivalent** resistance in ohms:

`floor(1 / sum(1 / r))` over every entry with `r > 0`.

Ignore entries `<= 0`. If the list is empty or every entry is invalid, return `0`.

You may use floating-point for the reciprocal sum, then floor the final value.

## Constraints

- `0 <= len(resistors) <= 50`
- Each element `-10^3 <= resistors[i] <= 10^6`
