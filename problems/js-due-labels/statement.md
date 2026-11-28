A todo app shows friendly labels next to due dates. Given `today` and a list of due `dates` (all `YYYY-MM-DD`), return a label for each, where `d` is the number of days from today to the date:

| Days | Label |
|---|---|
| d < −1 | `overdue by N days` (N = −d) |
| d = −1 | `overdue by 1 day` |
| d = 0 | `today` |
| d = 1 | `tomorrow` |
| 2 ≤ d ≤ 6 | `in N days` |
| d ≥ 7 | `in W weeks` where W = floor(d / 7), or `in 1 week` when W is 1 |

## Constraints

- Up to 2000 dates, all valid dates between 1970 and 2100.
