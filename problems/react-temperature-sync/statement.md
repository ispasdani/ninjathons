Two inputs, Celsius and Fahrenheit, must always agree. Neither input owns the temperature: the **parent** stores what was typed last and in which scale, and derives both inputs' values from that.

Each event is `c TEXT` or `f TEXT`: the user typed `TEXT` (possibly empty, possibly not a number) into that input. After each event, output `C=… F=… VERDICT`:

- The input that was just typed into shows `TEXT` exactly as typed.
- The other shows the converted value (F = C × 9/5 + 32, C = (F − 32) × 5/9), rounded to 3 decimals with `Math.round(x * 1000) / 1000` and written with `String()`, or empty if `TEXT` is blank or `Number(TEXT)` is `NaN`.
- `VERDICT` is `boils` if the Celsius value is a number ≥ 100, `does not boil` if it's another number, or `-` if it's empty or not a number.

## Constraints

- Up to 2000 events; `TEXT` has up to 12 characters.
