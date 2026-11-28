A **component** is a JavaScript function that returns UI. That's all.

```jsx
function Greeting() {
  return <h1>Hello, world</h1>;
}
```

Use it like an HTML tag:

```jsx
function App() {
  return (
    <main>
      <Greeting />
      <Greeting />
    </main>
  );
}
```

## Rules

- **Names start with a capital letter.** `<greeting />` would be treated as an HTML tag; `<Greeting />` is your component.
- **Return one root element.** Wrap siblings in a parent, or in a **fragment** (`<>…</>`) when you don't want an extra element in the DOM.
- **Components must be pure while rendering**: given the same props and state, return the same UI, and don't change anything outside (no editing global variables, no DOM changes, no fetching). Side effects belong in event handlers or effects, coming later.
- **Don't define components inside other components.** A component defined inside another is a new function on every render, so React treats it as a different component each time and throws away its state.

## Composition

Components contain components, forming a **tree**. Each use is a separate **instance**: three `<Card />`s are three independent cards, each with its own state. React renders the tree depth-first: a component, then its children, each fully, before moving on to the next sibling. The exercise has you build that tree for a set of components.

## One component per file

```jsx
// src/components/Card.jsx
export default function Card() {
  return <article className="card">…</article>;
}

// src/App.jsx
import Card from "./components/Card.jsx";
```

Group files by feature (`components/cart/`, `components/profile/`) as the app grows, rather than having one giant folder.

## How big should a component be?

Split when a part of the UI has its own job, is reused, or the file is getting hard to read. A good component does one thing, like a good function. Don't split everything into tiny pieces from the start: extract components when you see the need.

## Thinking in React

A useful way to start any UI:

1. Draw boxes around every part of a mockup and name them: those are your components.
2. Arrange them as a tree.
3. Build a static version that just renders hard-coded data.
4. Then work out what state you need and where it lives (the state lessons).
