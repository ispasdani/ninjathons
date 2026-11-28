## Hint

One regular expression can check the format and capture the sign, whole part and decimals: `/^(-)?(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?$/`.

## Hint

Use `class ParseError extends Error` and `err instanceof ParseError` in the `catch`, so real bugs still crash loudly instead of being reported as bad input.

## Hint

Work in whole cents: `"5.5"` is 550, `"5.05"` is 505. Never multiply a float by 100.
