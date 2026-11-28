Build a reusable form validator driven by a **schema**, the kind of thing you'd wire up to every form on a site.

`schemaJson` maps field names to rule objects; `valuesJson` maps field names to what was typed. A value is treated as text (`String(value)`); a missing value or `null` counts as empty (`""`).

For each field in the schema, in schema order, collect messages:

- If the value is empty: `is required` when `required` is true, and no other checks run.
- Otherwise, in this order, each that fails:
  - `minLength`: `must be at least N characters`
  - `maxLength`: `must be at most N characters`
  - `pattern` (a regular expression that must match the **whole** value): `has the wrong format`
  - `min` / `max`: if either is set and the value isn't a number (`Number(v)` is `NaN`): `must be a number` (once); otherwise `must be at least N` / `must be at most N`
  - `equals` (another field's name): `must match FIELD` if the value differs from that field's value

Return `JSON.stringify` of an object mapping each field **with** errors to its array of messages, in schema order (`{}` if the form is valid).

## Constraints

- Up to 20 fields; patterns are valid regular expressions.
