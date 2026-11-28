## Refs

`useRef` gives you a box that keeps its value between renders **without** causing a re-render when it changes.

**DOM access** is the classic use:

```jsx
function SearchBox() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Search</button>
    </>
  );
}
```

Other uses: storing a timer id, the previous value of a prop, an `AbortController`. Anything you need to remember but that doesn't affect what's shown. Don't read or write `ref.current` during rendering; use it in handlers and effects.

## When React re-renders

A component re-renders when its state changes, and then **all of its descendants re-render too**, whether or not their props changed. That's usually fast enough: rendering is just calling functions and comparing results, and React only touches the DOM where something differs.

## memo

`memo` lets a component skip re-rendering when its props are the same as last time (compared with `Object.is`, prop by prop):

```jsx
const ProductRow = memo(function ProductRow({ product, onSelect }) { … });
```

If the parent re-renders but `product` and `onSelect` are the same references, the row and its whole subtree are skipped. The exercise has you work out which components render for a given tree.

## Keeping props stable

`memo` is useless if you pass a new object or function on every render:

```jsx
<ProductRow product={product} onSelect={() => select(product.id)} /> // new function every time
```

`useCallback` and `useMemo` keep references stable between renders:

```jsx
const handleSelect = useCallback((id) => setSelected(id), []);
const sorted = useMemo(() => products.toSorted(byPrice), [products]);
```

`useMemo` also avoids repeating expensive calculations, such as sorting thousands of items.

## Don't optimise blindly

Most slowness isn't fixed by sprinkling `memo` everywhere, and every memo adds complexity. Instead:

1. **Measure** with the React DevTools **Profiler**: record an interaction and see which components rendered and how long they took.
2. Often the fix is structural: **move state down** into the component that uses it, so fewer components re-render, or pass expensive subtrees as `children`.
3. Then memoise the few components that are genuinely expensive.

The **React Compiler**, now stable, adds this memoisation automatically at build time, which is making manual `useMemo` and `useCallback` much less necessary in new projects. Understanding why it helps is still valuable.
