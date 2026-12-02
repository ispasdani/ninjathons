A fixed resistor drops voltage in proportion to current. You are given the supply voltage in **millivolts** (`voltsMilli`) and resistance in **ohms** (`resistanceOhms`, at least 1).

Return the steady current in **milliamps**:

`floor(voltsMilli / resistanceOhms)`.

## Constraints

- `1 <= resistanceOhms <= 10^6`
- `0 <= voltsMilli <= 10^9`
