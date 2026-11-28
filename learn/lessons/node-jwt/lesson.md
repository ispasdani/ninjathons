Sessions work well for server-rendered apps. APIs used by mobile apps or other services often use **tokens** instead: the client sends `Authorization: Bearer <token>` with each request. The most common format is the **JSON Web Token** (JWT).

## What's in a JWT

```text
eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyXzQyIiwiZXhwIjoxNzk4MDAwMDAwfQ.k3Fj…
```

Three base64url parts separated by dots:

1. **Header**: `{"alg":"HS256","typ":"JWT"}`, the signing algorithm.
2. **Payload**: **claims** about the user and the token: `sub` (who it's about), `exp` (expiry time), `iat` (issued at), `nbf` (not before), `iss` (issuer), `aud` (intended audience), plus any of your own, like `role`.
3. **Signature**: computed from the first two parts with a secret key (HS256) or a private key (RS256, ES256).

The payload is **encoded, not encrypted**: anyone can read it. Never put secrets in it.

## Issuing and verifying

```js
import jwt from "jsonwebtoken";

const token = jwt.sign({ sub: user.id, role: user.role }, config.JWT_SECRET, {
  expiresIn: "15m", issuer: "auth.example.com", audience: "api",
});

function requireToken(req, res, next) {
  const header = req.get("Authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "missing token" });
  try {
    req.user = jwt.verify(token, config.JWT_SECRET, {
      algorithms: ["HS256"], issuer: "auth.example.com", audience: "api",
    });
    next();
  } catch {
    res.status(401).json({ error: "invalid token" });
  }
}
```

Verifying checks the signature **and** the claims: not expired, already valid, the right issuer and audience. Always **pin the algorithm**: some old libraries accepted `"alg": "none"` (no signature at all), letting anyone forge tokens. The exercise has you implement the claim checks.

A small **leeway** (a few seconds) for `exp` and `nbf` tolerates clocks that disagree slightly between servers.

## The catch: you can't revoke a JWT

A signed token stays valid until it expires; the server doesn't look anything up. If a token leaks or a user logs out, it still works. The usual compromise:

- **Short-lived access tokens** (5–15 minutes),
- a **refresh token** (long-lived, stored server-side and revocable) used to get new access tokens.

## Where to store tokens in the browser

`localStorage` is readable by any script, so an XSS bug can steal tokens. An `HttpOnly` cookie can't be read by scripts. For browser apps talking to your own API, plain sessions with secure cookies are often simpler and safer than JWTs; tokens shine for mobile apps and service-to-service calls.

## Choosing

| | Sessions | JWTs |
|---|---|---|
| server state | yes (session store) | no (until you add refresh tokens) |
| revoke instantly | yes | not until expiry |
| works across services | needs a shared store | yes, with the public key |
| typical use | web apps | APIs, mobile, microservices |
