Treat the parallel arrays as two maps (`keys[i]` → `vals[i]`). Merge `a` with `b`; when a key appears in both, **b** wins. Return sorted entries formatted as `"key:value"`.

## Constraints

- `aKeys.length == aVals.length`, `bKeys.length == bVals.length`
- Each array length `<= 10^4`
