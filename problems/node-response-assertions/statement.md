Route tests send a request (with a library like Supertest) and then assert on the response. Implement the assertions.

`responseJson` is `{"status": N, "headers": {…}, "body": …}`. Header names are case-insensitive. For each expectation output `ok` or the failure message:

| Expectation | Passes when | Failure message |
|---|---|---|
| `status N` | the status is `N` | `expected status N, got S` |
| `header NAME VALUE` | the header equals `VALUE` (the rest of the line), or matches it as a regular expression if it's written `/…/` | `expected header NAME, but it is missing`, or `expected header NAME to be "VALUE", got "ACTUAL"` (`… to match /…/, got …` for a pattern), with values JSON-quoted |
| `body PATH JSON` | the value at `PATH` (dot-separated keys and array indexes) deep-equals `JSON` | `expected body.PATH to equal JSON, got ACTUAL` (`ACTUAL` as JSON, or `undefined`) |
| `length PATH N` | the value at `PATH` is an array of length `N` | `expected body.PATH to have length N, got L` (or `got not an array`) |

An expectation in any other form, or a `body` expectation whose JSON doesn't parse, gives `bad expectation`.
