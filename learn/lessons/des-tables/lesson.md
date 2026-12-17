A table is a list of rows that all mean the same thing. Each column has a name and a Postgres type.

`text` is words, `integer` is a whole number, `numeric` is an exact decimal (use it for money), `boolean` is true or false, `timestamptz` is an instant, `date` is a calendar day.

```dbml
Table books {
  isbn text [pk]
  title text [not null]
  pages integer
}
```

`isbn` identifies one book. `title` is required. `pages` may be empty, which is different from zero.
