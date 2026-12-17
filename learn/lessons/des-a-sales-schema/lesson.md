Copying `customer_name` onto every order feels convenient and goes stale the day the customer renames themselves. Store the name once and point at it.

A small sales shape is then customers, products, orders, lines and shipments. The lines are the grain of "what was sold". The order is the grain of "when and who". A shipment is a later fact about an order, so it points at the order and may not have a time yet.

```dbml
Table loans {
  id integer [pk]
  member_id integer [not null]
  book_id integer [not null]
}

Ref: loans.member_id > members.id [delete: restrict]
Ref: loans.book_id > books.id [delete: restrict]
```

Both deletes restrict: a loan is a fact you don't want to vanish because someone removed a member.
