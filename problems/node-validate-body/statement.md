Validate a form submission with a chain of sanitisers and validators per field, like `express-validator`.

`rulesJson` maps each field to a list of steps, run in order on the value (as a string; missing or `null` is `""`):

| Step | Kind | Does |
|---|---|---|
| `optional` | | if the raw value is missing or `""`, skip the field entirely (no errors, not in the output) |
| `trim`, `lowercase` | sanitiser | change the value |
| `escape` | sanitiser | replace `& < > " '` with `&amp; &lt; &gt; &quot; &#x27;` |
| `toInt` | sanitiser | `parseInt(value, 10)` (the value becomes a number) |
| `notEmpty` | validator | `must not be empty` |
| `isEmail` | validator | `must be an email address` (something@something.something, no spaces) |
| `isLength:MIN-MAX` | validator | `must be MIN to MAX characters` |
| `isInt` or `isInt:MIN-MAX` | validator | digits with an optional `-` (and within the range): `must be a whole number` or `must be a whole number from MIN to MAX` |

A field stops at its first failed validator, reporting `FIELD: MESSAGE`. If any field failed, return `["errors", …messages in field order]`. Otherwise return `["ok", JSON]` with the sanitised values of the fields (in rule order, optional fields skipped).
