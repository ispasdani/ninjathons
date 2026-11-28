**Props** are how a parent passes data to a child, like arguments to a function:

```jsx
<Avatar user={currentUser} size={48} rounded />
```

```jsx
function Avatar({ user, size = 32, rounded = false }) {
  return (
    <img
      src={user.avatarUrl}
      alt={user.name}
      width={size}
      height={size}
      className={rounded ? "avatar avatar-round" : "avatar"}
    />
  );
}
```

- A component receives one argument, the **props object**, usually destructured in the parameter list.
- Strings can be written in quotes; anything else goes in braces.
- A prop written alone (`rounded`) is `true`.

## Defaults

Default values in destructuring apply when a prop is **`undefined`**, meaning it was not passed. Passing `null` does **not** trigger the default:

```jsx
<Avatar user={u} size={null} /> // size is null, not 32
```

That's standard JavaScript behaviour, and it surprises people regularly.

## children

Whatever you put between a component's tags arrives as the `children` prop:

```jsx
function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

<Card title="Billing">
  <p>Your next invoice is on 1 March.</p>
</Card>
```

This makes layout components (cards, modals, page shells) wrap any content.

## Passing functions

Props can be functions, which is how children talk back to parents:

```jsx
<SearchBox onSearch={(query) => setQuery(query)} />
```

Name them `onSomething`, like DOM events.

## Spreading props

```jsx
function Button({ variant = "primary", className = "", ...rest }) {
  return <button className={`btn btn-${variant} ${className}`} {...rest} />;
}
```

`...rest` collects every other prop (`onClick`, `type`, `disabled`, `aria-label`) and passes them on, so the component works like a real button. Use it in wrappers like this, not as a habit everywhere: it hides which props a component actually uses.

## Props are read-only

A component must never change its props. They belong to the parent. When something needs to change, the parent changes its state and passes new props. Data flows **down** the tree; events flow **up** through callbacks.
