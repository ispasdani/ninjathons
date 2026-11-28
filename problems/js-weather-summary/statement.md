A weather API returns an hourly forecast. Turn it into one summary line per day for your weather app.

`json` is an object with `units` (`"C"` or `"F"`) and `hours`: an array, in time order, of `{"time": "YYYY-MM-DDTHH:MM", "tempC": number, "rainMm": number, "windKph": number}`. Temperatures always arrive in Celsius.

For each day, in order, return:

`DATE: LOW°U to HIGH°U, REST`

- `LOW` and `HIGH` are the day's lowest and highest temperatures, converted to the requested unit if it's `F` (F = C × 9/5 + 32) and then rounded with `Math.round`. `U` is the unit letter.
- `REST` is `rain from HH:MM` with the time of the first hour that day with at least 0.5 mm of rain, or `dry`.
- Then, if any hour that day has wind of 50 kph or more, add `, windy`.

## Constraints

- Up to 16 days of hourly data.
