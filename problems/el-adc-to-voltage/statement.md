An ADC returns unsigned integer `code` from a converter with `bits` resolution (1 to 15 inclusive) and reference `vrefMilli` millivolts. Map the reading to millivolts:

`floor(code * vrefMilli / ((1 << bits) - 1))`.

## Constraints

- `1 <= bits <= 15`
- `0 <= code < 2**bits`
- `0 <= vrefMilli <= 10^6`
