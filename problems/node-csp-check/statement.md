A **Content Security Policy** header tells the browser which sources a page may load scripts, styles, images and so on from. Even if an attacker injects a `<script>`, the browser refuses to run it. Decide what the browser allows.

`policy` is directives separated by `;`, each a name and space-separated sources (names are case-insensitive; if a directive appears twice, the first wins). Each load is `TYPE URL` with `TYPE` one of `script`, `style`, `img`, `connect`, `font`, `frame`, and `URL` absolute, relative to `pageOrigin`, or `inline` (an inline script or style).

The directive for a load is `TYPE-src`, falling back to `default-src`; with neither, the load is `allowed`. Otherwise it's allowed if any source matches, and else `blocked by DIRECTIVE` (the one actually used). Sources:

- `'none'` matches nothing; `'self'` matches the page's origin exactly; `*` matches any http or https URL;
- `'unsafe-inline'` is the only source that allows `inline` (and matches nothing else);
- a scheme like `data:` or `https:` matches URLs with that scheme;
- a host source `[scheme://][*.]host[:port][/path]`: the scheme if given must match (if omitted, the URL's scheme must be the page's, or https when the page is http); `*.example.com` matches subdomains only, otherwise the host must be equal; the port must match if given, and otherwise the URL must have no explicit port; a path ending in `/` matches that prefix, any other path must be equal.
