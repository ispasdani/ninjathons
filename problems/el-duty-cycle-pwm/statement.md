A square wave stays high for `highTime` units and repeats every `period` units (`period` at least 1). Return duty cycle in **milli-percent** (per-ten-thousand, where 10000 means 100%):

`floor(10000 * highTime / period)`.

## Constraints

- `0 <= highTime <= period <= 10^6`
