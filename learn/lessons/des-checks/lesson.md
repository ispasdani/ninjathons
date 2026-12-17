A check is a boolean expression the row must satisfy. `quantity > 0` refuses a line that sells nothing. The database checks it on every insert and update.

The type has to be able to hold the value. Money in `real` drifts. `numeric` doesn't.

```dbml
Table ratings {
  id integer [pk]
  stars integer [not null, check: stars >= 1]
}
```

A check names the column it constrains. It is part of the schema, not a comment.
