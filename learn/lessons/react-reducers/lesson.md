When a component's state updates get complicated (many handlers, each touching several pieces of state), the logic gets scattered. A **reducer** gathers it into one pure function.

```jsx
function todosReducer(todos, action) {
  switch (action.type) {
    case "added":
      return [...todos, { id: action.id, text: action.text, done: false }];
    case "toggled":
      return todos.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "deleted":
      return todos.filter((t) => t.id !== action.id);
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

function TodoApp() {
  const [todos, dispatch] = useReducer(todosReducer, []);
  return <AddTodo onAdd={(text) => dispatch({ type: "added", id: crypto.randomUUID(), text })} />;
}
```

## The pieces

- **State**: whatever the reducer manages.
- **Actions**: plain objects describing **what happened** (`{ type: "toggled", id }`), not how to change the state.
- **The reducer**: `(state, action) => newState`. It must be **pure**: no mutation, no fetching, no random numbers, no reading the clock. Generate ids and timestamps when dispatching, and put them in the action.
- **dispatch**: sends an action; React runs the reducer and re-renders.

## Why reducers?

- All the ways state can change are listed in one place.
- Event handlers become one-liners that describe intent.
- Reducers are trivial to test: call them with a state and an action, check the result.
- Debugging is easier: log each action and you have a history of everything that happened.

## Undo and redo

Because every state is a value you never mutate, keeping history is easy. Wrap the state:

```js
{ past: [...], present: currentState, future: [...] }
```

- A normal change pushes `present` onto `past`, sets the new present and clears `future`.
- Undo moves `present` to the front of `future` and takes the last of `past`.
- Redo does the reverse.

A limit on `past` keeps memory bounded. The exercise has you write this reducer. With mutation, undo would be nearly impossible: the "previous" states would all have been changed in place.

## useState or useReducer?

Either works for anything. Use `useState` for independent, simple values; reach for `useReducer` when several values change together, the next state depends on the previous one in non-trivial ways, or you want to test the logic separately. Combined with context, a reducer can manage state for a whole section of the app.
