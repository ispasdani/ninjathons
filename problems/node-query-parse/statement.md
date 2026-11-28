Express turns `?tag=a&tag=b&filter[price][max]=50` into `req.query`. Write that parser and return its result as JSON (`JSON.stringify`, keys in the order first seen).

- Split on `&`, ignoring empty pieces. Each piece is `key=value` (or just `key`, meaning an empty value). Decode both with `+` as a space, then `decodeURIComponent` (leave a piece undecoded if decoding fails).
- A plain key seen once is a string; seen again, its value becomes an array of all its values in order.
- **Brackets** build nested objects: `a[b][c]=1` sets `{"a":{"b":{"c":"1"}}}`. An **empty** bracket at the end appends to an array: `ids[]=1&ids[]=2` → `{"ids":["1","2"]}`. A missing level is created as an object, or as an array if the next bracket is empty. If a level already holds a string, it's replaced by a new object or array.
- A leading `?` is ignored.
