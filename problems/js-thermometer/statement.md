Write a `Temperature` class that stores one temperature privately (a `#private` field) and exposes it through **getters and setters** in three units: `celsius`, `fahrenheit` and `kelvin`. Setting any unit below absolute zero (−273.15 °C) must throw and leave the temperature unchanged.

Start one thermometer at 0 °C and run `ops`:

- `get U` (U is `c`, `f` or `k`) outputs the temperature in that unit, to 2 decimal places.
- `set U VALUE` sets it in that unit. No output, unless it's below absolute zero: then output `"error"`.

Conversions: F = C × 9/5 + 32, K = C + 273.15.

## Constraints

- Up to 2000 operations, values between −1000 and 1000 with up to 2 decimals.
