A primary key identifies one row and never repeats. Most tables use a meaningless integer. Sometimes the real code is the key: a warehouse code, a country code.

Unique is weaker. An email can't repeat, but it isn't what other tables should point at, because people change emails.

```dbml
Table countries {
  code text [pk]
  name text [not null]
}
```

Here `code` is the key. A users table would more often keep an integer `id` and mark `email` unique.
