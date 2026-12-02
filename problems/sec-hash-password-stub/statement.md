Deterministic **non-cryptographic** password hashing stub for teaching storage format.

1. Let `h = password + salt`.
2. Repeat `rounds` times: set `h` to the decimal string of the sum of Unicode code points in `h`.
3. Return `h + ":" + salt`.

Do **not** use real crypto libraries.

## Constraints

- `0 <= password.length <= 200`
- `1 <= rounds <= 20`
