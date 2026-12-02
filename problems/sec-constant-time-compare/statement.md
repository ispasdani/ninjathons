Compare two strings in a **length-safe** way suitable for teaching constant-time comparison habits.

If the lengths differ, return `false` immediately. When lengths match, walk every index and combine character differences so you never stop early on the first mismatch; return `true` only when all characters match.

This is a teaching stub: real constant-time code also hides timing in the length check. Here we only require equal-length full scans.

## Constraints

- `0 <= len(a), len(b) <= 10^4`
- ASCII strings
