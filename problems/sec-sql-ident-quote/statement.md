Validate and quote a SQL identifier (teaching stub).

If `ident` matches `[A-Za-z_][A-Za-z0-9_]*`, wrap it in double quotes with internal quotes doubled. Valid identifiers have no internal quotes, so the result is `"` + ident + `"`.

If invalid, return an empty string.

## Constraints

- `0 <= ident.length <= 128`
