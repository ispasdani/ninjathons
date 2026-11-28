When a component's state changes, React re-renders it **and all its descendants**, unless a descendant is wrapped in `memo` and its props haven't changed. Model which components render.

Each component is `NAME PARENT KIND USES`: `PARENT` is `-` for the root; `KIND` is `memo` or `plain`; `USES` is a comma-separated list of state keys its props depend on (or `-`). Components are listed with parents before children, and siblings in render order.

Each event is `OWNER KEY VALUE`: component `OWNER` sets its state `KEY` to `VALUE`.

- If the value is the same as that state's current value (initially unset), React bails out: output `-`.
- Otherwise `OWNER` re-renders. Then each child, recursively: a `plain` child always re-renders when its parent does; a `memo` child re-renders only if `KEY` is in its `USES`, otherwise it and its whole subtree are skipped.

Output the names that render, in render order (a component before its children, children in order), separated by spaces.
