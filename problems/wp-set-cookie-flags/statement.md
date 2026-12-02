Build a minimal `Set-Cookie` value: `name=value`, then if `secure` append `; Secure`, then if `httpOnly` append `; HttpOnly` (that order).

## Constraints

- Name and value are non-empty ASCII tokens
