Rendering must be pure. But sometimes a component must **synchronise with something outside React**: connect to a chat server, subscribe to window resizes, set the page title, start a timer. That's what **effects** are for.

```jsx
useEffect(() => {
  const connection = createConnection(roomId);
  connection.connect();
  return () => connection.disconnect(); // cleanup
}, [roomId]);
```

## When effects run

- After React has rendered and updated the screen.
- The **dependency array** controls when:

| Dependencies | Runs |
|---|---|
| none (no array) | after **every** render |
| `[]` | once, after the component **mounts** |
| `[roomId]` | after mounting, and after any render where `roomId` changed |

Dependencies are compared with `Object.is`, like state.

## Cleanup

The function you return runs **before the effect runs again** and when the component **unmounts**. When `roomId` changes, React disconnects from the old room before connecting to the new one. When several effects are due after a render, React runs all their cleanups first, then all the new effects, in the order they're declared. The exercise has you predict that sequence.

In development, Strict Mode mounts every component, unmounts it and mounts it again, to check your cleanup works. If your effect breaks when run twice, the cleanup is missing something.

## List every dependency

Every reactive value the effect uses (props, state, functions defined in the component) belongs in the array. The `react-hooks/exhaustive-deps` lint rule checks this. Leaving one out means the effect keeps using an old value: a "stale closure" bug.

## You might not need an effect

Effects are for synchronising with **external systems**. Common misuses:

- **Computing derived data**: `useEffect(() => setFullName(first + " " + last), [first, last])` causes an extra render and a moment of wrong data. Just compute `const fullName = first + " " + last` during render.
- **Responding to an event**: code that should run because the user clicked belongs in the click handler, not in an effect watching some state.
- **Resetting state when a prop changes**: use a `key` instead (from the keys lesson).

If there's no external system involved, there's probably a simpler way.

## Fetching data in effects

Fetching is a synchronisation with the server, so effects can do it, with care for race conditions. That's covered in the data fetching lesson, which also shows why most apps use a library for it.
