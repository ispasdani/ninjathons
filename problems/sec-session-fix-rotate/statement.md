After privilege change, replace one session token in a list.

Copy `oldTokens`, set `copy[index] = newToken`, and return the new list. If `index` is out of range, return a copy unchanged.

## Constraints

- `0 <= oldTokens.length <= 10^4`
- tokens are non-empty strings up to 64 chars
