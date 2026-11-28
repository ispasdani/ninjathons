HTTP is **stateless**: each request arrives on its own, with no memory of the last one. To keep someone logged in, the server needs a way to recognise their requests. The classic answer is a **session**.

## Cookies

A cookie is a small piece of data the server asks the browser to store and send back with every request to that site:

```text
Set-Cookie: sid=s%3Aa8F3k…; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800
```

From then on, every request includes `Cookie: sid=s%3Aa8F3k…`.

## Server-side sessions

The cookie holds only a long, random **session id**. The actual data (which user is logged in, a cart, flash messages) lives on the server, in a **session store**, usually your database or Redis:

```js
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
const PgStore = connectPgSimple(session);

app.use(session({
  store: new PgStore({ pool }),
  secret: config.SESSION_SECRET,     // signs the cookie so it can't be forged
  resave: false,
  saveUninitialized: false,           // no session until there's something to store
  rolling: true,                      // extend the expiry on each request
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000, httpOnly: true, secure: true, sameSite: "lax" },
}));

// later
req.session.userId = user.id;
```

Because the data is on the server, you can **revoke** a session at any time: delete it from the store and the cookie becomes useless. That's the big advantage over putting everything in the cookie itself.

## Expiry

- **Absolute**: the session ends a fixed time after login.
- **Rolling** (sliding): every request pushes the expiry back, so active users stay logged in and idle ones are logged out.

Expired sessions should be deleted from the store; most stores clean up on a schedule. The exercise traces logins, requests, expiry and logout over time.

## Getting the security right

- **`HttpOnly`**: JavaScript can't read the cookie, so an XSS bug can't steal it.
- **`Secure`**: only sent over HTTPS.
- **`SameSite=Lax`**: not sent on cross-site POSTs, which blocks most CSRF attacks.
- **Regenerate the id on login** (`req.session.regenerate`): otherwise an attacker who planted a session id in your browser before you logged in ("session fixation") would share your logged-in session.
- **Destroy the session on logout** (`req.session.destroy`), not just clear the cookie: a copied cookie would otherwise still work.

## Flash messages

A common use of sessions: storing a one-time message ("Your post was saved") before a redirect, and showing it on the next page. `connect-flash` or a few lines of middleware do it.
