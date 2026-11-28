Convert in both directions. For each entry in `values`:

- If it's made only of digits, it's a number: return its Roman numeral if it's from 1 to 3999, otherwise `"invalid"`.
- Otherwise it's a Roman numeral: return its value as a string if it's a **correctly written** numeral from 1 to 3999, otherwise `"invalid"`.

Numerals use I=1, V=5, X=10, L=50, C=100, D=500, M=1000, written largest first, with the six subtractive pairs IV, IX, XL, XC, CD, CM. "Correctly written" means it's exactly how the number would be written in that standard form: `IIII`, `VX`, `IC` and `MMMM` are all invalid.

Write the tests first: they're the fastest way to pin down the tricky cases.

## Constraints

- Up to 5000 values, each up to 20 characters.
