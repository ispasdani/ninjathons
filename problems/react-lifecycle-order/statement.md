Class components have **lifecycle methods** that React calls in a fixed order. Given a tree of class components, list the calls.

Each entry of `tree` is `NAME PARENT` (`-` for the root), children listed in order. Events:

- `mount`: if not mounted, for each component depth-first: `NAME.constructor`, `NAME.render`, then its children are mounted, then `NAME.componentDidMount`. So a child's `componentDidMount` comes **before** its parent's.
- `setState NAME` (only if mounted and `NAME` is in the tree): `NAME` and its descendants update: `.shouldComponentUpdate`, `.render`, the children's updates, then `.componentDidUpdate`.
- `unmount`: if mounted, `NAME.componentWillUnmount` for each component, parent **before** children.

Output every call in order.
