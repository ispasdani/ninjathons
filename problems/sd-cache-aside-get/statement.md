Pure cache-aside lookup (no mutations). For each key in `gets`, return the value from the cache map if present, else from the database map, else `-1`. Cache and DB are described by parallel key/value arrays.

## Constraints

- Key arrays match their value arrays in length
- `0 <= gets.length <= 200`
