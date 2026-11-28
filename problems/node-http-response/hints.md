## Hint

`new TextEncoder().encode(body).length` (or `Buffer.byteLength(body)` in Node) gives the length in bytes.

## Hint

Getting `Content-Length` wrong makes clients cut the body short or hang waiting for more, which is why frameworks compute it for you.
