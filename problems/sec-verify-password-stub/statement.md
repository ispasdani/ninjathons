Verify a password against a stored value from the hash stub: `hash:salt`.

Split on the last `:`, recompute `hashPassword(password, salt, 1)`, and compare for exact string equality.

## Constraints

- same lengths as hash stub
