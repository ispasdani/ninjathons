Every app on the internet is probed by bots within minutes of going live. A handful of defences stop most attacks; this lesson collects them.

## Security headers with helmet

```js
import helmet from "helmet";
app.use(helmet());
```

One line sets sensible headers:

- `Strict-Transport-Security`: browsers use HTTPS only for your site.
- `X-Content-Type-Options: nosniff`: browsers trust your `Content-Type` instead of guessing.
- `X-Frame-Options` / `frame-ancestors`: your pages can't be framed by other sites (clickjacking).
- `Referrer-Policy`, and it removes `X-Powered-By: Express`.
- A default **Content Security Policy**.

## Content Security Policy

CSP is a second line of defence against XSS. The policy lists where each kind of resource may come from:

```text
Content-Security-Policy: default-src 'self'; img-src 'self' data:; script-src 'self' https://cdn.example.com/js/; style-src 'self' 'unsafe-inline'
```

- Each directive (`script-src`, `img-src`, `style-src`, `connect-src`…) lists allowed sources; missing ones fall back to `default-src`.
- `'self'` is your own origin; `'none'` blocks everything; host sources can include a scheme, a `*.` subdomain wildcard, a port and a path.
- **Inline** scripts are blocked unless you allow `'unsafe-inline'` (don't, for scripts) or use nonces or hashes.

So even if an attacker manages to inject `<script>` into a page, the browser refuses to run it. The exercise has you decide what a given policy allows. Start strict, watch the browser console for violations, and loosen only what you need. `Content-Security-Policy-Report-Only` lets you test a policy without breaking anything.

## The other big ones

| Attack | Defence |
|---|---|
| **SQL injection** | parameterised queries, always |
| **XSS** | escape output (templates do), CSP, never `innerHTML` with user data |
| **CSRF** (another site submits a form as your user) | `SameSite` cookies; CSRF tokens for older browsers or cross-site setups |
| **Brute-force login** | rate limiting (`express-rate-limit`) and lockouts |
| **Path traversal** | never build file paths from user input without checks |
| **Mass assignment** | only copy the fields you expect from `req.body` (`matchedData`), so nobody sets `isAdmin: true` |
| **Leaking errors** | generic error pages in production; details only in logs |

## Dependencies

Most code in your app is other people's. Run `npm audit`, keep packages updated (Dependabot or Renovate open the PRs for you), and be wary of tiny, unmaintained packages.

## Secrets and least privilege

Give the app's database user only the permissions it needs. Keep secrets out of the repository. Use different secrets for each environment.

The OWASP Top Ten (owasp.org) is the standard list of web application risks; skim it once a year.
