When a list changes, React needs to know which old item corresponds to which new one. Without help, it matches **by position**, so inserting an item at the start makes every item look changed. **Keys** tell React each item's identity:

```jsx
{todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)}
```

Now if a todo is inserted at the top, React sees that all the old keys are still there, creates one new item, and leaves the rest alone.

## Keys preserve state, not just speed

Keys matter for correctness, not only performance. Each component instance keeps its own state (the text in an input, whether a row is expanded) attached to its position or key. With index keys, deleting the first row shifts every row's state onto the wrong item: the input you typed in jumps to the next todo. With stable keys, state stays with the item it belongs to.

## Choosing keys

- Use a **stable, unique id from your data**: a database id, a slug, a `crypto.randomUUID()` assigned when the item is created.
- Keys only need to be unique **among siblings**, not across the app.
- **Don't use the array index** if the list can be reordered, filtered or have items inserted or removed. Index keys are fine only for static lists that never change.
- **Don't generate keys during render** (`key={Math.random()}`): every render then looks like a brand-new list, and React recreates every item, losing all state.

## How React moves keyed items

React walks the new list in order and, for each key that already existed, checks where it was in the old list. It remembers the furthest-right old position it has kept in place so far; an item that was **before** that position must be moved. New keys are created, and old keys that are gone are removed.

This simple strategy is fast, with one quirk you'll see in the exercise: moving the first item to the end moves one node, but moving the last item to the front moves **every other** node. Nobody notices for small lists, but it's a nice example of how understanding the algorithm explains real behaviour.

## Keys to reset state

A key can also be used deliberately to make React throw away a component's state:

```jsx
<ProfileForm key={userId} userId={userId} />
```

When `userId` changes, the key changes, so React unmounts the old form and mounts a fresh one with clean state. It's a neat trick that avoids writing effects to reset fields.
