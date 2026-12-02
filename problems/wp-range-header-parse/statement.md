Parse a single HTTP `Range` value like `bytes=start-end` for a resource of `size` bytes (`size` is total length; valid byte indices are `0 .. size-1`).

- On success return `[start, end]` **inclusive**, each endpoint clamped into `0 .. size-1`.
- Support suffix form `bytes=-N` meaning the last `N` bytes.
- On invalid syntax or empty resource, return `[]`.

## Constraints

- `0 <= size <= 10^9`
