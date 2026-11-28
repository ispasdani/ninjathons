Model where an app with protected routes sends people. The user starts signed out at `/`.

**Protected** paths: `/dashboard`, anything under `/dashboard/`, `/settings`, and anything starting with `/admin`. When the app goes to a path `P` (compare using `P` without its `?query`):

1. signed out and `P` is protected → `/login?next=` + `encodeURIComponent(P)` (the full `P`, query included);
2. signed in and `P` is `/login` → `/dashboard`;
3. signed in, `P` starts with `/admin` and the role isn't `admin` → `/forbidden`;
4. otherwise → `P`.

Events:

- `visit PATH`: go to `PATH`.
- `login ROLE`: sign in with that role. If the current location is `/login?next=…`, go to the decoded `next`; if it's plain `/login`, go to `/dashboard`; otherwise stay (going to the current location again, which applies the rules).
- `logout`: sign out and go to the current location again (so a protected page sends you to log in).

Output the location after each event.
