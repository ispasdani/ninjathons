An app on your laptop helps nobody. Deploying means running it on a server that's always on, reachable at a URL, with a production database.

## Where to deploy

- **Platforms as a service** (Render, Railway, Fly.io, Heroku): connect a Git repository, set environment variables, and they build and run your app, often with a managed PostgreSQL database alongside. The easiest start.
- **Serverless platforms** (Vercel, Netlify functions): each request runs a short-lived function. Great for APIs and Next.js; less suited to long-lived connections like WebSockets.
- **Your own server** (a VPS): full control, and full responsibility for updates, security and restarts.

## Configuration from the environment

The same code runs on your laptop, in CI and in production; what changes is **configuration**: the port, the database URL, secrets, feature flags. Following the *twelve-factor app* principles, it comes from environment variables, never from code:

```js
// config.js: read and validate once, at start-up
import { z } from "zod";

const Env = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.string().url(),
  SESSION_SECRET: z.string().min(32),
});

export const config = Env.parse(process.env); // throws, listing every problem, if anything is wrong
```

Validating at start-up means a missing variable stops the deploy immediately with a clear message, instead of crashing on the first request that needs it. Report **every** problem at once. The exercise has you build this validation.

## Production details

- **Listen on the platform's port**: `app.listen(config.PORT)`, never a hard-coded one.
- **`NODE_ENV=production`** makes Express and many libraries faster and less chatty (no stack traces in error pages).
- **Behind a proxy**: platforms put a load balancer in front of your app. Set `app.set("trust proxy", 1)` so `req.ip` and secure cookies work.
- **Run migrations** as part of the release (`prisma migrate deploy`), not by hand.
- **Logs**: write to stdout; the platform collects them. Log errors with enough context to debug, and never log passwords or tokens.
- **Health checks**: a `GET /health` that returns 200 lets the platform know the app is alive.
- **Graceful shutdown**: on `SIGTERM`, stop accepting connections, finish in-flight requests, close the database pool.

## Secrets

Secrets live in the platform's environment settings, never in Git. If one is ever committed, assume it's compromised: rotate it (issue a new one), don't just delete the commit.

## Checklist before going live

HTTPS (platforms do it for you), validated config, migrations applied, error pages that don't leak details, security headers (helmet), rate limiting on login, backups for the database, and a way to see logs. Then tell your friends.
