Gluing file paths together with `+` breaks in many small ways: doubled slashes, leftover `..`, a missing separator. Node's `path` module does it properly. Write a version of `path.resolve`-style joining for POSIX paths:

- Process `parts` left to right. A part starting with `/` is **absolute**: it throws away everything before it.
- Within each part, split on `/`: skip empty segments and `.`; `..` removes the previous segment (in an absolute path, `..` at the root stays at the root; in a relative path with nothing to remove, the `..` is kept).
- Join the result with `/`, starting with `/` if the path is absolute. An empty relative result is `.`.

## Constraints

- Up to 20 parts, each up to 100 characters.
