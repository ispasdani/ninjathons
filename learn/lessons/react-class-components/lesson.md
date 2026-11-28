Before hooks arrived in 2019, components that needed state were written as **classes**. You won't write many new ones, but plenty of existing code uses them, and error boundaries still require a class.

```jsx
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState((s) => ({ count: s.count + 1 }));
  }

  render() {
    return <button onClick={this.handleClick}>Clicked {this.state.count} times</button>;
  }
}
```

## The differences

- Props are `this.props`; state is one object, `this.state`.
- `this.setState(partial)` **merges** the partial object into the state (unlike `useState`'s setter, which replaces).
- Methods passed as event handlers lose `this` (from the `this` lesson!), so they're bound in the constructor or written as arrow-function class fields: `handleClick = () => { … }`.

## Lifecycle methods

| Method | When | Hook equivalent |
|---|---|---|
| `constructor` | before the first render | `useState` initial values |
| `render` | every render | the function body |
| `componentDidMount` | after first mounting | `useEffect(…, [])` |
| `shouldComponentUpdate` | before a re-render; return `false` to skip it | `memo` |
| `componentDidUpdate(prevProps, prevState)` | after each update | `useEffect` with dependencies |
| `componentWillUnmount` | before removal | an effect's cleanup |

## The order matters

When a tree mounts, each component is constructed and rendered **parent first**, but `componentDidMount` fires **children first**: a parent isn't fully mounted until all its children are. Updates follow the same pattern for `componentDidUpdate`. Unmounting calls `componentWillUnmount` from the parent down. The exercise has you produce this order for a tree.

Effects with hooks follow the same rule: children's effects run before their parents'.

## Error boundaries

An error during rendering normally crashes the whole app. An **error boundary** catches errors in its subtree and shows a fallback instead. It still needs a class (or a library like `react-error-boundary`):

```jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { logError(error, info); }
  render() { return this.state.hasError ? <p>Something went wrong.</p> : this.props.children; }
}
```

## Converting to hooks

When you work on a class component, converting it to a function is often worthwhile: state becomes `useState` calls, lifecycle logic becomes effects grouped by **purpose** (rather than split across mount, update and unmount methods), and `this` disappears. Do it with tests in place.
