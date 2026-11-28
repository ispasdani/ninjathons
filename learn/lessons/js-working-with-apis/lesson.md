An **API** (here, a web API) is a URL that returns data instead of a page, usually as JSON. Weather, maps, payments, AI models: nearly every service offers one, and front ends spend much of their time talking to them.

## fetch

```js
const response = await fetch("https://api.example.com/forecast?city=Lisbon");
if (!response.ok) {
  throw new Error(`Request failed: ${response.status}`);
}
const data = await response.json();
```

- `fetch` returns a promise for a **Response**.
- The promise rejects only for network failures. A 404 or 500 is still a "successful" fetch, so **check `response.ok`** (true for status 200–299) yourself.
- `response.json()` reads the body and parses it, which is another promise.

## Status codes in brief

| Code | Means |
|---|---|
| 200 OK, 201 Created | success |
| 400 Bad Request | your request is malformed |
| 401 / 403 | not signed in / not allowed |
| 404 Not Found | no such resource |
| 429 Too Many Requests | slow down (rate limit) |
| 500, 502, 503 | the server's problem: often worth retrying |

## Query strings

Options usually go in the URL's query string. Don't build it by hand: special characters must be encoded (`São Paulo` becomes `S%C3%A3o+Paulo`), and forgetting breaks requests in odd ways. Let the URL APIs do it:

```js
const url = new URL("https://api.example.com/forecast");
url.searchParams.set("city", "São Paulo");
url.searchParams.set("units", "metric");
fetch(url);
```

## Sending data

```js
await fetch("/api/notes", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: "Buy milk" }),
});
```

## API keys

Many APIs need a key. Anything in front-end code is **public**: anyone can open DevTools and read it. For free or restricted keys (a weather API limited to your domain) that's acceptable; for anything that costs money or grants access, the key must live on a server you control, which calls the API for you. You'll build such servers in the Node course.

## CORS

Browsers only let a page read responses from **another** domain if that server allows it, with `Access-Control-Allow-Origin` headers. If you see a CORS error, it's the API's server deciding; no front-end code can fix it. Public APIs designed for browsers already send the header.

## Showing loading and errors

Every request has three states your UI should show: loading, success and failure. A spinner while waiting and a readable message on failure make the difference between an app that feels broken and one that feels solid.
