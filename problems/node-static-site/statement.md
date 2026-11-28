A small Node server (using only the built-in `http` module) serves a site of HTML pages. Decide what it sends for each requested URL. `files` lists the files in the site folder.

For each URL, ignore anything from `?` or `#` on, and URL-decode the path (if decoding fails, `400 bad request`). Then:

1. **Reject** path traversal: if any `/`-separated segment is `..`, or the path contains a backslash or a NUL character, `400 bad request`. (Otherwise a request for `/../../etc/passwd` could read files outside the site.)
2. A path other than `/` that ends with `/`: `301 PATH-WITHOUT-THE-SLASH`.
3. Otherwise the page name is `index` for `/`, or the path without its leading `/`. Try `NAME.html`, then `NAME` (for files like `style.css`), then `NAME/index.html`: `200 FILE` for the first that exists.
4. Otherwise `404 404.html`.
