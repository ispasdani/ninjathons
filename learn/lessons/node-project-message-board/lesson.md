Your first Express app: a mini message board. Anyone can read the messages; anyone can post one with their name and text.

## Features

- `GET /` lists the most recent messages, newest first, each with its author and how long ago it was posted ("2 min ago").
- `GET /new` shows a form; `POST /new` validates and saves the message, then redirects to `/`.
- `GET /messages/:id` shows one message, or a 404 page.

## Part 1: the request logic (checked)

The exercise checks the app's behaviour as a sequence of requests: posting with validation, redirecting after a successful post, listing the newest messages with relative times, showing single messages and answering unknown paths with 404. Keep messages in an array in memory for now.

## Part 2: the app

1. Set up Express with EJS, `express.urlencoded()` and a `public` folder for CSS.
2. A router for `/` and `/new`, and one for `/messages`.
3. Views: a layout with partials, `index.ejs` (the list), `form.ejs`, `message.ejs`, `404.ejs`.
4. Validate with express-validator, and re-render the form with errors and the typed values on failure.
5. Use `<%= %>` for all user content, and try posting `<script>alert(1)</script>` to see the escaping work.

## Deploying it

Put it online so friends can post. Platforms such as Render, Railway or Fly.io run Node apps from a Git repository; set the start command to `node app.js` and read the port from `process.env.PORT`. (The deployment lesson covers this properly.) In-memory data disappears whenever the server restarts, which is exactly the problem the next module solves with PostgreSQL.

## Stretch goals

- Pagination with `?page=2`, validated and clamped.
- A character counter on the form (a little client-side JavaScript), with the server still enforcing the limit.
- Sanitise names so nobody can impersonate "Admin".
