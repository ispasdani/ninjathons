Pack simplified snowflake components into one signed 32-bit-safe integer per row:

`id = (timestamps[i] % 2000) * 1_000_000 + (machineIds[i] % 100) * 10_000 + (sequences[i] % 10_000)`

Return one id per triple.

## Constraints

- Arrays have equal length, `0 <= length <= 200`
- Components are non-negative integers
