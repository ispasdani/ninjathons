Build an exclusive clubhouse where members write anonymous posts. Anyone can see the messages, but only **members** see who wrote them, and only **admins** can delete them. It's a focused exercise in authentication (who you are) and authorisation (what you may do).

## Features

- **Sign up** with first and last name, email and password (hashed with bcrypt), with a confirm-password check on the server.
- **Log in and out** with Passport's local strategy and sessions stored in PostgreSQL.
- **Join the club**: a page where a signed-in user enters a secret passcode to become a member.
- **Messages**: signed-in users can post (title, text, timestamp).
- **Viewing**: everyone sees messages; non-members see "Anonymous"; members see authors and dates.
- **Admins** can delete any message.

## Part 1: the rules (checked)

The exercise checks the permission logic as a series of events: who can post, join, delete and see what, with `401` for "log in first" and `403` for "not allowed". Get these right first; the rest is forms and templates.

## Part 2: the app

1. Schema: `users` (with `membership_status` and `is_admin`) and `messages` (with `author_id` referencing users).
2. Sign-up form with express-validator; check for an existing email; hash; insert; log them in.
3. Passport setup and session store; `res.locals.currentUser` for the views.
4. Middleware: `requireAuth`, `requireMember`, `requireAdmin`.
5. Views that show or hide authors and delete buttons based on the user's role. **And** check permissions on the server: hiding a delete button doesn't stop someone sending the request.

## Things to get right

- The passcode lives in an environment variable, never in the code or the page.
- Compare emails case-insensitively; store them lowercased.
- Admin status can only be set on the server (an admin checkbox on a hidden sign-up page, guarded by a second secret, is a classic version).

## Stretch goals

- Rate-limit login and the join page.
- Flash messages after each action.
- An admin page listing users, with the ability to grant or revoke membership.
