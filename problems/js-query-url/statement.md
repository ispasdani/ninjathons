Weather and search APIs take their options in the URL's query string. Build the request URL.

`base` is an absolute URL that may already have a query string and a `#fragment`. Each entry in `params` is `KEY=VALUE` (the first `=` separates them; the value can contain more `=`). Apply them in order:

- a non-empty value is **added** (a key can appear several times),
- an empty value (`KEY=`) **removes** every existing value for that key.

Then sort the parameters by key (keeping the relative order of values with the same key) and return the URL: origin, path, `?` and the encoded query (left out when there are no parameters), then the fragment. Encode exactly as `URLSearchParams` does (spaces become `+`).

## Constraints

- Up to 50 parameters; keys and values are printable ASCII.
