A JSON Web Token is three base64url-encoded parts joined by dots: `HEADER.PAYLOAD.SIGNATURE`. A server must check the signature **and** the claims. Assume the signature has already been verified; check everything else, in this order, returning the first problem:

1. Not exactly three parts, a part with characters other than `A–Z a–z 0–9 - _`, or a header or payload that isn't a JSON object after base64url decoding (UTF-8): `invalid: malformed`.
2. Header `alg` isn't `HS256` (so `none` and unexpected algorithms are refused): `invalid: algorithm ALG not allowed`.
3. Payload has no numeric `exp`: `invalid: no expiry`.
4. `now >= exp + leeway`: `invalid: expired`.
5. A numeric `nbf` (not before) with `now < nbf - leeway`: `invalid: not yet valid`.
6. `iss` isn't `issuer`: `invalid: wrong issuer`.
7. `aud` (a string or an array of strings) doesn't include `audience`: `invalid: wrong audience`.

Otherwise `valid for SUB` (the `sub` claim). Times are in seconds.
