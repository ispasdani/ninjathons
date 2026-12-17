Some rows have no single column that identifies them. A shipment item is the shipment plus the sku. That pair is the primary key, and there is no extra id.

A foreign key can be a pair too. If a city is `(country_code, name)`, a venue has to send both columns. One column would not pick out a city: lots of countries have a Springfield.

```dbml
Table room_days {
  room_id integer [not null]
  day date [not null]
  indexes {
    (room_id, day) [pk]
  }
}
```
