Props come from outside. **State** is a component's own memory: what's typed in a field, whether a menu is open, the current page.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}
```

- `useState(0)` returns the current value and a **setter**. `0` is the initial value, used only on the first render.
- Calling the setter tells React to **re-render** the component with the new value.
- Each instance of `Counter` has its own `count`.

Why not just use a variable? A local `let count = 0` is reset every time the function runs, and changing it doesn't tell React to re-render.

## Rules of hooks

Functions starting with `use` are **hooks**. Call them only at the **top level** of a component (not inside conditions, loops or nested functions), so React can match each call to its state by order.

## State is a snapshot

This surprises everyone once:

```jsx
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
  console.log(count); // still the old value
}
```

One click adds **1**, not 3. During this render `count` is a constant, say 0, so the handler asks three times to "set count to 1". The setter doesn't change the variable; it schedules a new render where `count` will be 1.

## Updater functions

When the next value depends on the previous one, pass a function:

```jsx
setCount((c) => c + 1);
setCount((c) => c + 1);
setCount((c) => c + 1); // +3
```

React queues the updates and applies them in order, each receiving the result of the one before. Mixing them follows the same logic: a plain value replaces whatever was queued, and an updater builds on it. The exercise has you predict the results of mixed queues.

## Batching

React groups all the state updates in one event handler into a **single** re-render, so updating three pieces of state doesn't render three times.

## What belongs in state

Keep the **minimum**: anything that can be calculated from props or other state should be calculated, not stored (the derived data rule from the lists lesson). Ask of each candidate: does it change over time? Is it passed in from a parent? Can it be computed? Only the first, without the others, is state.
