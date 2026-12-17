Null means the value is unknown, not that it is zero or an empty string. Mark a column `not null` when a row without it would be nonsense.

A default fills the column when an insert doesn't mention it. `now()` is the current time. `false` is a fine default for a flag that starts off.

```dbml
Table bookmarks {
  id integer [pk, increment]
  saved boolean [not null, default: false]
  created_at timestamptz [not null, default: now()]
}
```

`increment` makes `id` an identity: the database picks the next number.
