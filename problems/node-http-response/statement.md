Under Express, every response is plain text sent over a socket. Build one, line by line.

1. The status line: `HTTP/1.1 STATUS REASON`, using the reason phrases for 200 `OK`, 201 `Created`, 204 `No Content`, 301 `Moved Permanently`, 302 `Found`, 304 `Not Modified`, 400 `Bad Request`, 401 `Unauthorized`, 403 `Forbidden`, 404 `Not Found`, 405 `Method Not Allowed`, 409 `Conflict`, 500 `Internal Server Error`; anything else is `Unknown`.
2. One line per header, in order, as `Name: value`: header names are case-insensitive, so write them in canonical form (each dash-separated word capitalised, the rest lowercase: `content-type` → `Content-Type`), and trim the value. Ignore any `Content-Length` given.
3. `Content-Length: N` with the body's length in **bytes** of UTF-8 (not characters: `é` is 2 bytes, an emoji 4), unless the status is 204 or 304, which have no body.
4. An empty line, then the body (left out entirely for 204 and 304).
