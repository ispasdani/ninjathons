In the JavaScript course you built apps by changing the DOM by hand: create an element, set its text, append it, remove it later. That works for small apps. As apps grow, keeping the page in sync with the data becomes the hardest part: every change to the data needs matching DOM code, and it's easy to miss one.

## Declarative UI

React flips the approach. Instead of writing **how** to update the page step by step, you describe **what** it should look like for the current data:

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

When the data changes, React calls your function again, gets the new description, and works out the DOM changes for you. You never write `appendChild` or `remove`. The "single source of truth" idea from the library and todo projects is now built in.

## Components

A React app is made of **components**: functions that return a piece of UI. They compose like HTML elements (`<App>` contains `<Header>` and `<TodoList>`) and each can be developed, tested and reused on its own.

## How React updates the page

1. Your components return a tree of **elements**: plain objects describing the UI (often called the virtual DOM).
2. When state changes, React renders again and gets a new tree.
3. It **compares** the new tree with the previous one (reconciliation) and applies only the differences to the real DOM.

Comparing children is the interesting part. Without extra information, React matches children **by position**: the first old child with the first new child, and so on. The exercise has you compute exactly those updates for a list, and you'll see why inserting at the start of a list is costly without **keys**, which come a few lessons later.

## React is a library

React handles rendering and state. Routing, data fetching, forms and styling come from other libraries or frameworks (React Router, TanStack Query, Next.js), which you'll meet later in this course. That flexibility is a strength, but it means many decisions are yours.

## What you need to know first

React is "just JavaScript" to a large degree: you'll use `map`, `filter`, destructuring, spread, arrow functions, modules and closures constantly. If any of those feel shaky, revisit the JavaScript course before going further.
