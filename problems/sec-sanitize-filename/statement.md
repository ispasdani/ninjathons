Make a user-supplied filename safe for storage.

Replace each forbidden character with `_`. Forbidden: `/ \ : ? * " < > |` plus ASCII control chars (code < 32).

Trim leading/trailing whitespace after replacements. If nothing remains, return `"_"`. Truncate to **64** characters maximum.

## Constraints

- `0 <= name.length <= 500`
