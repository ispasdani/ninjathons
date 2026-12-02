You measure `voltsMilli` millivolts across a part and `currentMilli` milliamps through it (current at least 1). Estimate resistance in **ohms**:

`floor(voltsMilli / currentMilli)`.

## Constraints

- `0 <= voltsMilli <= 10^9`
- `1 <= currentMilli <= 10^6`
