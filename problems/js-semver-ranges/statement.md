`package.json` lists dependencies with **version ranges**. Given a version `MAJOR.MINOR.PATCH` and a range, return whether the version satisfies it.

| Range | Allows |
|---|---|
| `*` | anything |
| `1.4.2` | exactly 1.4.2 |
| `>=1.4.2` | 1.4.2 or higher |
| `<2.0.0` | lower than 2.0.0 |
| `~1.4.2` | at least 1.4.2, same major **and** minor: `>=1.4.2 <1.5.0` |
| `^1.4.2` | at least 1.4.2 without changing the leftmost **non-zero** part: `>=1.4.2 <2.0.0` |
| `^0.4.2` | `>=0.4.2 <0.5.0` (major is 0, so minor is the leftmost non-zero part) |
| `^0.0.3` | only `0.0.3` |

Compare versions part by part as **numbers** (so 1.10.0 is higher than 1.9.0).

## Constraints

- Every part is a whole number from 0 to 999; no pre-release tags.
