## Hint

base64url is base64 with `-` and `_` instead of `+` and `/`, and no `=` padding: swap the characters back, pad to a multiple of 4, then decode.

## Hint

Anyone can read a JWT's payload: it's encoded, not encrypted. Never put secrets in it, and always pin the expected algorithm when verifying.
