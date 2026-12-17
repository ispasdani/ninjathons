Grain is what one row stands for. If an order can contain many products, those products are not columns on the order (`sku1`, `sku2`) and they are not one wide row. Each line is a row.

The same move pulls repeating phones out of a person. One person, many numbers, a child table.

```dbml
Table trips {
  id integer [pk]
  name text [not null]
}

Table trip_stops {
  id integer [pk]
  trip_id integer [not null]
  city text [not null]
}

Ref: trip_stops.trip_id > trips.id [delete: cascade]
```

Ask "what is one row?" before you add a column.
