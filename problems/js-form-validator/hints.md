## Hint

Anchor the pattern yourself: `new RegExp("^(?:" + pattern + ")$")`. The group stops a pattern like `a|b` turning into `^a|b$`.

## Hint

Write each rule as its own small check. Adding a rule later should be one more `if`, or one more entry in a table of rules.
