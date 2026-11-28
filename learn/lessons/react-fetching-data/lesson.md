Most components need data from a server. The basic pattern uses an effect, because fetching is synchronising the component with something outside React.

```jsx
function ProductPage({ id }) {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setProduct(null);
    setError(null);

    fetch(`/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => { if (!ignore) setProduct(data); })
      .catch((err) => { if (!ignore) setError(err); });

    return () => { ignore = true; };
  }, [id]);

  if (error) return <p>Couldn't load the product.</p>;
  if (!product) return <p>Loading…</p>;
  return <h1>{product.name}</h1>;
}
```

## The race condition

Without the `ignore` flag there's a subtle bug. Type quickly into a search box and several requests are in flight at once. Responses can arrive **out of order**: if the request for "rea" is slow and the one for "react" is fast, "rea"'s results arrive last and overwrite the correct ones. The screen then shows results for something the user isn't searching for.

The cleanup function runs when `id` (or the query) changes, marking the previous request as ignored, so only the **latest** request can update the state. The exercise has you trace both behaviours.

`AbortController` goes further by actually cancelling the old request:

```jsx
const controller = new AbortController();
fetch(url, { signal: controller.signal });
return () => controller.abort();
```

## The problems with effect fetching

The pattern works, but doing it by hand in every component means:

- repeated loading and error boilerplate,
- no **caching**: going back to a page fetches it again,
- **waterfalls**: a parent fetches, renders a child, which only then starts its own fetch,
- no automatic refetching when data changes elsewhere.

## Data libraries

That's why most apps use **TanStack Query** (React Query) or **SWR**:

```jsx
const { data, isPending, error } = useQuery({
  queryKey: ["product", id],
  queryFn: () => fetch(`/api/products/${id}`).then((r) => r.json()),
});
```

They handle caching, deduplication, race conditions, retries and background refetching. Frameworks like Next.js and React Router's loaders fetch on the server or before rendering instead. Understanding the effect version is still essential, because it's what these tools do for you.
