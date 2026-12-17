An enum is a value with a fixed set of names: pending, paid, cancelled. It lives with the schema. You use it when the list is part of the design and each value has no columns of its own.

A lookup table is a real table. Use it when a status has a label, a sort order, or rows that an admin will add. The other table stores the code and references it.

```dbml
Enum ticket_priority {
  low
  normal
  urgent
}
```

The column's type is the enum's name. Value order is part of the definition.
