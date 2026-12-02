Electrical power is voltage times current. Given `voltsMilli` (mV) and `currentMilli` (mA), return dissipated power in **milliwatts**:

`floor(voltsMilli * currentMilli / 1000)`.

The division accounts for both quantities being in milli-units.

## Constraints

- `0 <= voltsMilli, currentMilli <= 10^6`
