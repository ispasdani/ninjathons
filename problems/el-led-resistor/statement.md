Size a series resistor for an LED: supply `vSupplyMilli` mV, forward voltage `vLedMilli` mV, target current `iLedMilli` mA.

Return resistance in **ohms**:

`floor((vSupplyMilli - vLedMilli) / iLedMilli)` when `iLedMilli > 0` and `vSupplyMilli > vLedMilli`; otherwise return `0`.

## Constraints

- `0 <= vSupplyMilli, vLedMilli <= 10^6`
- `0 <= iLedMilli <= 10^3`
