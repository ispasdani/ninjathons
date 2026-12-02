An RC network's time constant is `tau = R * C`. You get resistance `rOhms` (ohms) and capacitance `cNano` (nanofarads). Return **tau in microseconds**:

`floor(rOhms * cNano / 1000)`.

## Constraints

- `0 <= rOhms, cNano <= 10^9`
