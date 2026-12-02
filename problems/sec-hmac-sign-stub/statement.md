Non-cryptographic HMAC teaching stub. Return the integer:

`sum over i` of `(code(message[i]) * (i + 1)) XOR code(key[i mod key.length])`

`code` is Unicode code point (same as `ord` / `charCodeAt`). Empty `key` yields `0`.

## Constraints

- `0 <= message.length <= 10^4`
- `0 <= key.length <= 200` (if zero, return 0)
