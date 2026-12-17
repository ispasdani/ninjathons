A group is a name for a cluster of tables: warehouse, sales. It doesn't change the foreign keys. It tells a reader where to look when the diagram gets crowded.

The last exercise is a brief, the way a schema actually arrives. One row of `order_lines` is one product on one order. The order knows the customer and the time. Status is a closed list. The index is how you'll look orders up, not a new uniqueness rule.

```dbml
Table invoices {
  id integer [pk]
}

Table payments {
  id integer [pk]
  invoice_id integer [not null]
}

Ref: payments.invoice_id > invoices.id [delete: cascade]

TableGroup billing {
  invoices
  payments
}
```
