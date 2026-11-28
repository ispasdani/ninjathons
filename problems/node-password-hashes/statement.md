Real apps store passwords with a slow, salted hash like bcrypt or Argon2, in a self-describing format such as `$2b$12$SALT…HASH`. Practise the **verification logic** with a toy hash in the same shape (never use this toy hash for real passwords).

Stored hashes look like `$toy$COST$SALT$HASH`:

- `COST` is a whole number from 1 to 16; `SALT` is at least 4 letters or digits; `HASH` is exactly 8 lowercase hex digits. Anything else: `invalid hash`.
- The toy hash `H(text)` is 32-bit FNV-1a: start with `h = 0x811c9dc5`; for each character, `h = h XOR charCode`, then `h = (h × 0x01000193) mod 2^32` (use `Math.imul` and `>>> 0`). Write it as 8 hex digits.
- To derive: `h = H(SALT + PASSWORD)`, then `2^COST` times: `h = H(h + SALT)`.

For each `attempts[i]` checked against `stored[i]`: `wrong password` if the derived hash differs; otherwise `ok`, or `ok, rehash to cost C` if the stored cost is below `currentCost` (the moment to upgrade the hash, because you only have the plain password while the user is logging in).
