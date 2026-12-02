Return whether an `Origin` header value may access the API.

Allow on **exact** string match in `allowed`, or when `allowed` contains the wildcard `"*"`.

## Constraints

- `0 <= origin.length <= 200`
- `0 <= allowed.length <= 20`
