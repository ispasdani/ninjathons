Given an `Accept-Language` header and a list of languages the server offers, return the **first** offered language that appears in the header's preference order. Ignore `;q=` weights; take only the tag before `;` on each comma-separated entry. Matching is case-insensitive; return the string from `available` as written there. If nothing matches, return `""`.

## Constraints

- `available.length <= 32`, tags are short ASCII strings
