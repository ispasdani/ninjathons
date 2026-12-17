When one customer has many orders, the link is a column on the orders: `customer_id` references `customers.id`. The diagram draws that as a line.

What happens if the customer is deleted? `restrict` refuses the delete while orders remain. `cascade` deletes the children too. Order lines usually cascade, because a line with no order is nothing.

```dbml
Table customers {
  id integer [pk]
  name text [not null]
}

Table invoices {
  id integer [pk]
  customer_id integer [not null]
}

Ref: invoices.customer_id > customers.id [delete: restrict]
```

The `>` means many invoices point at one customer, and the foreign key is on the left.
