Write four rules of a linter. For each line of code (numbered from 1), report problems as `LINE:COLUMN RULE` (columns from 1), in order of line, and within a line in the order the rules are listed here:

1. **no-var**: the line uses the word `var` followed by whitespace, not as part of a longer name (`variable`, `$var`, `myvar` don't count). Report the column of the `v`. At most once per line.
2. **eqeqeq**: every `==` or `!=` that isn't part of `===`, `!==`, `<=`, `>=` or a longer run of `=`. Report the column of its first character, once per occurrence.
3. **no-trailing-spaces**: the line ends in spaces or tabs. Report the column of the first trailing one.
4. **max-len**: the line is longer than 80 characters. Report column 81.

Rules 1 and 2 ignore everything from `//` to the end of the line (a comment). There are no strings or regular expressions containing `//`.

## Constraints

- Up to 2000 lines, each up to 200 characters.
