Write `titleCase(text)` for headline-style capitalisation, test-first: write a test for each rule, see it fail, then make it pass.

- Words are separated by whitespace; the result joins them with single spaces, with no space at either end.
- These small words are **lowercase**, unless they're the first or last word: a, an, and, as, at, but, by, for, in, of, on, or, the, to.
- A word with an uppercase letter **after its first character** (like `iPhone`, `NASA`, `McDonald`) is kept exactly as written.
- Every other word is lowercased and then capitalised; in hyphenated words, each part is capitalised (`state-of-the-art` → `State-Of-The-Art`).

## Constraints

- `0 <= text.length <= 1000`, letters, digits, hyphens, apostrophes and spaces.
