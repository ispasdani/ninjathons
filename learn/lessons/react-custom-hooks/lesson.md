When the same stateful logic appears in several components (subscribing to the window size, syncing with `localStorage`, fetching data), extract it into a **custom hook**: a function whose name starts with `use` and that calls other hooks.

```jsx
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

const [theme, setTheme] = useLocalStorage("theme", "light");
```

## What hooks share, and what they don't

Custom hooks share **logic**, not **state**. Two components calling `useLocalStorage("theme")` each get their own `useState` inside the hook. (To share state, use context or lift it up.)

## Rules

- The name starts with `use`, so React's lint rules can check it.
- Call hooks only at the top level of the custom hook, like in a component.
- Return whatever's convenient: a value, an array like `useState`, or an object for several values.

## More examples

```jsx
function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const mql = matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

const isWide = useMediaQuery("(min-width: 900px)");
```

`useDebouncedValue`, `useOnlineStatus` and `useInterval` are other common ones.

## Inside a data-fetching hook

Libraries like TanStack Query and SWR are, at heart, custom hooks with a shared **cache** behind them. For each key they decide:

- **no cached data** (or it was garbage-collected after going unused for a while): show a loading state and fetch;
- **fresh** data (fetched within the "stale time"): serve it from the cache, no request;
- **stale** data: show it immediately **and** refetch in the background ("stale while revalidate").

That's why pages using them feel instant when you go back to them. The exercise has you implement those decisions.

## Don't over-abstract

Extract a hook when logic is actually repeated, or when it makes a component much easier to read. A hook used once that hides two lines of code makes the code harder to follow, not easier.
