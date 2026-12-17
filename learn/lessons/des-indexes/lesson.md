An index tells the database how a table is searched. It doesn't add a fact about the row. An index on `(customer_id, created_at)` serves "this customer's orders, newest last". It is not unique: a customer has many orders.

A unique index is a rule and a lookup. Memberships can keep their own `id` as the primary key and still refuse a second row for the same user and team.

```dbml
Table follows {
  id integer [pk]
  follower_id integer [not null]
  followee_id integer [not null]
  indexes {
    (follower_id, followee_id) [unique]
  }
}
```
