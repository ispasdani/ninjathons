Before reaching for a framework, build a website with nothing but Node's built-in `http` module. You'll appreciate what Express does for you, and understand what's happening underneath it.

## The site

Four pages: `index.html`, `about.html`, `contact-me.html` and `404.html`, with a shared stylesheet. Visiting `/` shows the home page, `/about` the about page, and anything unknown the 404 page with a **404 status**.

## The server

```js
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";

const root = path.join(import.meta.dirname, "public");

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const result = await resolvePage(pathname); // your logic
  const body = await readFile(path.join(root, result.file));
  res.writeHead(result.status, { "Content-Type": contentType(result.file) });
  res.end(body);
});

server.listen(8080, () => console.log("http://localhost:8080"));
```

## Part 1: deciding what to send (checked)

The interesting part is deciding, for each URL, which file to send and with which status. The exercise checks that logic:

- `/` maps to `index.html`; `/about` to `about.html`; files like `/style.css` are served as they are; folders can have their own `index.html`.
- A trailing slash (`/about/`) **redirects** to the canonical URL, so each page has exactly one address.
- Unknown pages get `404.html`.
- Requests trying to escape the site folder are refused.

## Path traversal

If you naively join the URL onto your folder, a request for `/../../etc/passwd` reads files outside the site, perhaps your server's secrets. Attackers also encode the dots (`%2e%2e`) to slip past checks. Defend in depth:

1. **Decode** the path first, then reject any `..` segment, backslash or NUL byte.
2. After joining, check that the resolved path still starts with your root folder.

Every static file server, including Express's, does both.

## Content types

Send the right `Content-Type` for each extension (`text/html; charset=utf-8`, `text/css`, `image/png`), or browsers may refuse to apply styles or display files.

## Then: the same with Express

Rewrite the site with Express (next lesson) in about ten lines. That contrast is the point of the project.
