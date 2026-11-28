## Hint

Turn each table into a lookup by id first (that's what the joins do), then walk the loans once.

## Hint

Count days with `Date.UTC(...) / 86400000` so daylight-saving changes don't shorten or lengthen a day.
