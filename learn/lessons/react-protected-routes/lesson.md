Most apps have pages only some people may see: a dashboard for signed-in users, an admin area for admins. In a React app you handle this with **redirects** in the router, and the real protection happens on the server.

## A guard component

```jsx
import { Navigate, Outlet, useLocation } from "react-router";

function RequireAuth() {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    const next = location.pathname + location.search;
    return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />;
  }
  return <Outlet />;
}

// routes
{ element: <RequireAuth />, children: [
  { path: "dashboard", element: <Dashboard /> },
  { path: "settings", element: <Settings /> },
]}
```

Every route nested inside the guard is protected, and the guard renders its child routes through `<Outlet />` only when someone is signed in.

## Sending people back where they were going

Include the original path (with its query string) in the login URL, and after a successful login, navigate there:

```jsx
const [params] = useSearchParams();
navigate(params.get("next") ?? "/dashboard", { replace: true });
```

Without this, someone who opened a deep link gets dumped on the home page after signing in. Only follow `next` if it's a path on your own site (starts with a single `/`), otherwise attackers can craft login links that redirect to their sites.

## The other direction

A signed-in user visiting `/login` should go straight to their dashboard. And after logging out, a protected page should send them back to the login screen.

## Roles

```jsx
function RequireRole({ role }) {
  const { user } = useAuth();
  return user?.role === role ? <Outlet /> : <Navigate to="/forbidden" replace />;
}
```

Show a clear "you don't have access" page rather than a confusing redirect loop.

## The browser is not security

Everything in a React app runs on the user's computer, where they can change any of it. A route guard only decides **what's shown**; it can't protect data. Every API request for protected data must check the user's session **on the server** and refuse if they aren't allowed. Route guards are about user experience; server checks are about security. You'll build those in the Node course.

## Loading state

On first load, the app may not know yet whether the user is signed in (it's checking a session). Show a spinner during that check; redirecting to login and then bouncing back is jarring.
