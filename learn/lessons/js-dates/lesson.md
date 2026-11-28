Dates look easy and aren't. Months have different lengths, there are leap years, and time zones and daylight saving time move clocks around. JavaScript's built-in `Date` handles the basics; knowing its traps saves hours.

## Creating dates

```js
new Date();                        // now
new Date("2026-11-28");            // midnight UTC on that day
new Date("2026-11-28T09:30");      // 09:30 in the *local* time zone
new Date(2026, 10, 28);            // local midnight: months start at 0, so 10 is November
Date.now();                        // milliseconds since 1 Jan 1970 UTC
```

Note the inconsistency: a date-only string is treated as UTC, a date-time string as local time. And month numbers start at 0 in the numeric form. Both catch everyone at least once.

Internally a `Date` is a single number: milliseconds since 1 January 1970 UTC. Everything else is a view of that number in some time zone.

## Reading parts

```js
const d = new Date("2026-11-28T09:30:00Z");
d.getFullYear(); d.getMonth(); d.getDate(); d.getDay(); // local time
d.getUTCHours();   // the UTC version
d.toISOString();   // "2026-11-28T09:30:00.000Z": the safe format for storing and sending
```

## Formatting for people

Don't build date strings by hand. `Intl.DateTimeFormat` formats for any language and region:

```js
new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(d); // "28 Nov 2026"
d.toLocaleDateString("pt-PT", { weekday: "long" });                  // "sábado"
new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-1, "day"); // "yesterday"
```

## Date arithmetic

Adding days by adding `24 * 60 * 60 * 1000` milliseconds is **wrong** in local time: on the day clocks change, a day is 23 or 25 hours long. Two safe approaches:

- Change the calendar fields and let `Date` roll over: `d.setDate(d.getDate() + 1)` (31 January + 1 becomes 1 February).
- For whole days between two dates, work in UTC, where every day is exactly 86,400,000 ms:

```js
const dayNumber = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 86400000;
const daysLeft = dayNumber(due) - dayNumber(today);
```

## Libraries

For anything beyond simple cases (adding months, time zones, parsing messy input), use a library. **date-fns** is a popular choice: small functions like `addDays`, `format`, `differenceInCalendarDays` and `isPast`, which work on ordinary `Date`s and can be imported one at a time. The upcoming `Temporal` API will eventually fix `Date`'s problems in the language itself.

## Store ISO strings

Save dates as ISO strings (`"2026-11-28"` for a day, `toISOString()` for a moment), and convert to `Date` only when you need to calculate or display. ISO strings sort correctly as text, survive JSON, and don't depend on anyone's time zone.
