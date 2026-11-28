**Passport** is Express middleware for authentication. It supports hundreds of "strategies" (username and password, Google, GitHub…). The **local strategy** handles the classic login form.

## Setting it up

```js
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";

passport.use(new LocalStrategy(async (username, password, done) => {
  try {
    const user = await db.findUserByUsername(username.toLowerCase());
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) return done(null, false, { message: "Invalid username or password" });
    return done(null, user);
  } catch (err) {
    return done(err);
  }
}));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  try { done(null, await db.findUserById(id)); } catch (err) { done(err); }
});

app.use(session({ … }));
app.use(passport.session());
```

- The **verify function** decides whether the credentials are good.
- **serializeUser** stores just the user's id in the session; **deserializeUser** loads the user on each request and puts it on `req.user`.

## Logging in and out

```js
app.post("/login", passport.authenticate("local", { successRedirect: "/", failureRedirect: "/login", failureMessage: true }));

app.post("/logout", (req, res, next) => {
  req.logout((err) => (err ? next(err) : res.redirect("/")));
});
```

Log out with a `POST`, not a link: a `GET` logout can be triggered by any page that embeds an image pointing at it.

## Protecting routes

```js
const requireAuth = (req, res, next) => (req.isAuthenticated() ? next() : res.redirect("/login"));
app.use("/dashboard", requireAuth);
```

In views, `res.locals.currentUser = req.user` (in a middleware) lets every template show the right navigation.

## Don't help attackers

- **One message for every failure.** "No such user" vs "wrong password" tells an attacker which usernames exist.
- **Compare usernames case-insensitively** and store them normalised, so `Ana` and `ana` aren't two accounts.
- **Slow down guessing**: after several failures in a short window, lock that name for a while (or require a CAPTCHA), and rate-limit the login route by IP. Apply the same rules to names that don't exist, so locks don't reveal anything either. The exercise implements this logic.
- **Never log passwords**, even failed ones.

## Beyond passwords

Many apps add "Sign in with Google/GitHub" (OAuth strategies), passkeys, or magic links by email. Hosted services (Auth0, Clerk, Supabase Auth) handle all of it for you, which is often the right call for real products. Building it once yourself is how you learn what they're doing.
