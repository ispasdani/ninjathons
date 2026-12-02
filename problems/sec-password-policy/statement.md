Return five booleans describing a password policy:

`[longEnough, hasLower, hasUpper, hasDigit, hasSpecial]`

- `longEnough`: length at least `minLen`
- `hasLower` / `hasUpper` / `hasDigit`: contains that class
- `hasSpecial`: at least one character that is **not** alphanumeric

## Constraints

- `0 <= password.length <= 200`
- `1 <= minLen <= 64`
