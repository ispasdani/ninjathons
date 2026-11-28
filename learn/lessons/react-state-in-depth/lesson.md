State can hold objects and arrays, but you must treat them as **read-only**. To change them, create new ones.

## Why mutation doesn't work

```jsx
const [user, setUser] = useState({ name: "Ana", city: "Porto" });

function move() {
  user.city = "Lisbon";   // mutates the existing object
  setUser(user);          // same object as before
}
```

React compares the new state with the old using `Object.is`. Same object, so React concludes nothing changed and may skip the re-render. Even when it does re-render, mutation breaks memoisation, effects that depend on the object, and features like "undo".

## Updating objects

Spread into a new object, overriding what changes:

```jsx
setUser({ ...user, city: "Lisbon" });
```

For nested objects, copy every level down to the change:

```jsx
setUser({
  ...user,
  address: { ...user.address, city: "Lisbon" },
});
```

## Updating arrays

| Instead of (mutating) | Use (new array) |
|---|---|
| `push`, `unshift` | `[...items, item]`, `[item, ...items]` |
| `splice` to remove | `items.filter((x) => x.id !== id)` |
| `items[i] = x` | `items.map((x) => (x.id === id ? { ...x, done: true } : x))` |
| `sort`, `reverse` | `items.toSorted(…)`, `[...items].reverse()` |

## Structural sharing

Immutable updates copy only the objects **on the path** to the change and reuse everything else. Updating `user.address.city` creates a new root, a new `user` and a new `address`, but the `todos` array is the very same object as before. That's cheap, and it's exactly what lets React (and `memo`, coming later) skip work quickly: a component receiving `todos` can see by reference that nothing changed. The exercise has you track which objects get new identities for each update.

Note the corollary: if a "change" sets a value to what it already is, a careful update returns the original object, and nothing re-renders.

## Keep state flat

Deeply nested state is painful to update. Prefer:

- storing ids rather than copies of objects (`selectedId` instead of `selectedItem`),
- a flat list or a lookup by id instead of trees nested five levels deep.

## Immer

For complex nested updates, the **Immer** library lets you write code that looks like mutation on a draft, and produces a correctly copied new object. It's popular and fine to use, once you understand what it's doing for you.
