## Hint

Convert each date to a day number. `Date.UTC(year, month - 1, day) / 86400000` gives a whole number of days and avoids daylight-saving surprises.

## Hint

Don't parse with `new Date("2026-03-29")` and local time: in some time zones a day is 23 or 25 hours long.
