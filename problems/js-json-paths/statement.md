`json` is a JSON document. Each path in `paths` points into it with dots for object keys and `[N]` for array positions, like `user.addresses[0].city` or `[2].name`.

For each path return the value it points to, written back as JSON with `JSON.stringify` (so strings come back quoted), or `"undefined"` if any step along the path doesn't exist: a missing key, an index past the end, or stepping into something that isn't an object or array.

## Constraints

- The document is under 50 KB; up to 500 paths; keys contain letters, digits and `_`.
