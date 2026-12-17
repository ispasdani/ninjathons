One to one: the child's primary key is the parent's id, so there can't be a second child. A profile keyed by `user_id` is one profile per user.

Many to many: neither side can hold a single id. Students and courses need `enrolments`, and the pair of ids is the primary key.

```dbml
Table castings {
  actor_id integer [not null]
  film_id integer [not null]
  indexes {
    (actor_id, film_id) [pk]
  }
}
```

The join table can later grow a column of its own, such as the role name, without changing the key.
