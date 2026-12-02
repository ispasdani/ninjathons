Compare two entity tags after normalizing each: strip a leading `W/` (weak prefix); strip one pair of surrounding double quotes if present; then test equality.

## Constraints

- Tag strings length `<= 256`
