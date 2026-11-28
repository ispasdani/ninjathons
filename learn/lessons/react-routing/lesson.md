A single-page app loads one HTML page, but people still expect URLs: bookmarks, the back button, sharing a link to a product. **Client-side routing** maps URLs to components without reloading the page. **React Router** is the most used library for it.

```bash
npm install react-router
```

## Defining routes

```jsx
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <Products /> },
      { path: "products/:id", element: <ProductPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);
```

## Links, not anchors

```jsx
import { Link, NavLink } from "react-router";

<Link to="/products">Shop</Link>
<NavLink to="/cart" className={({ isActive }) => (isActive ? "active" : "")}>Cart</NavLink>
```

`Link` changes the URL without reloading the page. A plain `<a href>` would reload the whole app and lose its state. `NavLink` knows when it's active, and sets `aria-current="page"` for you.

## Dynamic segments

```jsx
import { useParams } from "react-router";

function ProductPage() {
  const { id } = useParams();
  …
}
```

`products/:id` matches `/products/42` and gives `id = "42"` (always a string). A `*` at the end matches everything after it, which is useful for docs sections and catch-all not-found pages.

## Which route wins?

When several patterns match a URL, the router doesn't take the first in your list: it ranks them by **specificity**. Static segments beat dynamic ones, which beat a splat, so `/products/new` wins over `/products/:id` for the URL `/products/new`, whatever order you wrote them in. The exercise has you implement this matching and ranking.

## Nested routes and layouts

Child routes render inside their parent's `<Outlet />`:

```jsx
function Layout() {
  return (
    <>
      <Header />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
```

The header and footer stay mounted while pages change, so their state survives navigation.

## Navigating from code

```jsx
const navigate = useNavigate();
navigate("/checkout/done", { replace: true });
```

`replace` swaps the current history entry instead of adding one, so the back button doesn't return to a finished form.

## Query strings

`useSearchParams()` reads and writes `?sort=price&page=2`. Keeping filters in the URL means a filtered view can be bookmarked and shared, which is often better than keeping them in state.
