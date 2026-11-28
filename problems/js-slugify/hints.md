## Hint

`str.normalize("NFD")` splits accented letters into a plain letter plus a combining mark; removing the range `\u0300-\u036f` then drops the marks.

## Hint

Work through the tests one at a time: make the first pass, then the next, without breaking the earlier ones. That's the whole idea of the testing module.
