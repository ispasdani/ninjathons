## Hint

Split on `$`: a valid hash gives exactly five parts, the first one empty.

## Hint

Compare the hashes in constant time (combine every character's difference, then check once), so the time taken doesn't leak how many characters matched. In Node, `crypto.timingSafeEqual` does it.
